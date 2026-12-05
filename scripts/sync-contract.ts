// Atualiza a cópia vendorizada do contrato público (openapi/openapi-public.json).
//
// Fonte padrão: https://docs.pinga.api.br/openapi-public.json. Para testar contra um contrato
// ainda não publicado, passe um caminho local ou outra URL: `bun scripts/sync-contract.ts <fonte>`.
import { readFileSync, writeFileSync } from "node:fs";

const source = process.argv[2] ?? "https://docs.pinga.api.br/openapi-public.json";
async function load(from: string): Promise<string> {
  if (!/^https?:\/\//.test(from)) return readFileSync(from, "utf8");
  const response = await fetch(from);
  if (!response.ok) throw new Error(`${from} respondeu ${response.status}`);
  return response.text();
}

// Grava o texto como veio, sem reformatar: a cópia fica idêntica byte a byte ao artefato publicado.
const text = await load(source);
let contract: { openapi?: string; paths?: object };
try {
  contract = JSON.parse(text) as typeof contract;
} catch (error) {
  throw new Error(`${source} não devolveu JSON: ${(error as Error).message}`);
}
if (!contract.openapi || !contract.paths) {
  throw new Error(`${source} não parece um documento OpenAPI`);
}
writeFileSync("openapi/openapi-public.json", text);
console.log(`openapi/openapi-public.json atualizado a partir de ${source}`);
