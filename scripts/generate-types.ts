// Gera src/generated/openapi.ts a partir do contrato público vendorizado (openapi/openapi-public.json).
//
// Dois ajustes sobre a saída padrão do openapi-typescript, ambos para o tipo dizer o que vai no wire:
//   1. Inteiros declarados como `["integer", "string"]`: o ASP.NET aceita ler número como string
//      (NumberHandling.AllowReadingFromString) e o schema registra isso, mas a API sempre escreve
//      número. O SDK tipa como `number`.
//   2. Objeto sem propriedades declaradas (`variables`, `metadata`) vira `Record<string, unknown>`,
//      não `Record<string, never>` — o segundo tornaria o campo impossível de preencher.
import { readFileSync, writeFileSync } from "node:fs";
import ts from "typescript";
import openapiTS, { astToString } from "openapi-typescript";

const NUMBER = ts.factory.createKeywordTypeNode(ts.SyntaxKind.NumberKeyword);
const NULL = ts.factory.createLiteralTypeNode(ts.factory.createNull());

const source = JSON.parse(readFileSync("openapi/openapi-public.json", "utf8"));

const ast = await openapiTS(source, {
  emptyObjectsUnknown: true,
  transform(schema) {
    const type = (schema as { type?: unknown }).type;
    if (!Array.isArray(type) || !type.includes("string")) return undefined;
    const numeric = type.includes("integer") || type.includes("number");
    if (!numeric) return undefined;
    return type.includes("null") ? ts.factory.createUnionTypeNode([NUMBER, NULL]) : NUMBER;
  },
});

const header = "// Gerado por scripts/generate-types.ts a partir de openapi/openapi-public.json. Não edite à mão.\n\n";
writeFileSync("src/generated/openapi.ts", header + astToString(ast));
console.log("src/generated/openapi.ts atualizado");
