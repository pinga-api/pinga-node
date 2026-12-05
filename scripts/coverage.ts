// Lógica do gate de cobertura SDK × contrato, separada da CLI (scripts/check-coverage.ts) para
// poder ser testada.
//
// O desenho é o mesmo para os SDKs das outras linguagens:
//   1. o SDK declara, num registro, cada operationId que cobre, com método, path e se manda
//      Idempotency-Key;
//   2. o gate lê o contrato publicado (openapi-public.json) e um arquivo de escopo
//      (sdk-coverage.json: tags obrigatórias + exclusões justificadas);
//   3. falha quando uma operação do escopo não tem método, quando um método aponta para uma
//      operação que não existe mais (ou mudou de método, path ou idempotência), quando uma
//      entrada do registro não é usada por nenhum método, e quando uma exclusão está vencida.

export interface ContractOperation {
  operationId: string;
  method: string;
  path: string;
  tag: string | undefined;
  idempotent: boolean;
}

export interface RegistryEntry {
  method: string;
  path: string;
  idempotent: boolean;
}

export interface CoverageConfig {
  scope: { tags: string[] };
  exclusions: Array<{ operationId: string; reason: string }>;
}

export interface CoverageReport {
  failures: string[];
  inScope: number;
  covered: number;
  excluded: number;
  outOfScopeCovered: string[];
}

const METHODS = ["get", "post", "put", "patch", "delete"] as const;

interface OpenApiDocument {
  paths: Record<string, Partial<Record<(typeof METHODS)[number], OpenApiOperation>>>;
}

interface OpenApiOperation {
  operationId?: string;
  tags?: string[];
  parameters?: Array<{ name?: string; in?: string }>;
}

export function readContract(document: OpenApiDocument): Map<string, ContractOperation> {
  const operations = new Map<string, ContractOperation>();
  for (const [path, item] of Object.entries(document.paths)) {
    for (const method of METHODS) {
      const operation = item[method];
      if (!operation?.operationId) continue;
      operations.set(operation.operationId, {
        operationId: operation.operationId,
        method: method.toUpperCase(),
        path,
        tag: operation.tags?.[0],
        idempotent: (operation.parameters ?? []).some((p) => p.in === "header" && p.name?.toLowerCase() === "idempotency-key"),
      });
    }
  }
  return operations;
}

export function checkCoverage(
  contract: Map<string, ContractOperation>,
  registry: Record<string, RegistryEntry>,
  usedByMethods: Set<string>,
  config: CoverageConfig,
): CoverageReport {
  const failures: string[] = [];
  const scope = new Set(config.scope.tags);
  const excluded = new Map(config.exclusions.map((e) => [e.operationId, e.reason]));

  for (const tag of scope) {
    if (![...contract.values()].some((op) => op.tag === tag)) {
      failures.push(`Tag de escopo "${tag}" não existe no contrato.`);
    }
  }

  for (const [operationId, entry] of Object.entries(registry)) {
    const operation = contract.get(operationId);
    if (!operation) {
      failures.push(`${operationId}: o SDK tem método para uma operação que não existe mais no contrato.`);
      continue;
    }
    if (operation.method !== entry.method || operation.path !== entry.path) {
      failures.push(`${operationId}: o SDK chama ${entry.method} ${entry.path}, o contrato diz ${operation.method} ${operation.path}.`);
    }
    if (operation.idempotent !== entry.idempotent) {
      failures.push(
        `${operationId}: o SDK ${entry.idempotent ? "manda" : "não manda"} Idempotency-Key, o contrato ${operation.idempotent ? "declara" : "não declara"} o header.`,
      );
    }
    if (!usedByMethods.has(operationId)) {
      failures.push(`${operationId}: está no registro, mas nenhum método do SDK a chama.`);
    }
  }

  for (const operationId of usedByMethods) {
    if (!(operationId in registry)) {
      failures.push(`${operationId}: um método chama uma operação que não está no registro.`);
    }
  }

  for (const [operationId, reason] of excluded) {
    if (!reason?.trim()) failures.push(`${operationId}: exclusão sem motivo.`);
    const operation = contract.get(operationId);
    if (!operation) {
      failures.push(`${operationId}: exclusão de uma operação que não existe mais no contrato. Remova a entrada.`);
    } else if (!scope.has(operation.tag ?? "")) {
      failures.push(`${operationId}: exclusão de uma operação fora do escopo. Remova a entrada.`);
    }
    if (operationId in registry) {
      failures.push(`${operationId}: excluída, mas o SDK já a cobre. Remova a exclusão.`);
    }
  }

  let inScope = 0;
  let covered = 0;
  for (const operation of contract.values()) {
    if (!scope.has(operation.tag ?? "")) continue;
    inScope++;
    if (operation.operationId in registry) {
      covered++;
    } else if (!excluded.has(operation.operationId)) {
      failures.push(`${operation.operationId} (${operation.method} ${operation.path}, ${operation.tag}): operação do escopo sem método no SDK.`);
    }
  }

  const outOfScopeCovered = Object.keys(registry).filter((id) => {
    const tag = contract.get(id)?.tag;
    return tag !== undefined && !scope.has(tag);
  });

  return { failures, inScope, covered, excluded: excluded.size, outOfScopeCovered };
}

/** operationIds que os métodos de recurso passam a `request(...)` ou `paginate(...)`. */
export function findUsedOperations(sources: string[]): Set<string> {
  const used = new Set<string>();
  const pattern = /\b(?:request|paginate)(?:<[^>]*>)?\(\s*"(\w+)"/g;
  for (const source of sources) {
    for (const match of source.matchAll(pattern)) {
      used.add(match[1] as string);
    }
  }
  return used;
}
