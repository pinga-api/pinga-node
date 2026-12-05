// Registro das operações do contrato que o SDK cobre, pelo `operationId` do openapi-public.json.
//
// Todo método de recurso chama `request("<operationId>", ...)` ou `paginate("<operationId>", ...)`
// com uma chave daqui. O gate de cobertura (scripts/check-coverage.ts) confere método, path e
// `Idempotency-Key` de cada entrada contra o contrato, e confere que cada entrada é usada.

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface OperationSpec {
  readonly method: HttpMethod;
  /** Path do contrato, com `{param}` no lugar dos parâmetros. */
  readonly path: string;
  /**
   * A operação aceita `Idempotency-Key`. O SDK manda a chave (a do chamador, ou uma gerada) e,
   * por isso, pode retentar a escrita com segurança.
   */
  readonly idempotent: boolean;
}

export const OPERATIONS = {
  // Envio
  sendEmail: { method: "POST", path: "/v1/emails", idempotent: true },
} as const satisfies Record<string, OperationSpec>;

export type OperationId = keyof typeof OPERATIONS;
