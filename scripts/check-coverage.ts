// Gate de cobertura SDK × contrato. Ver scripts/coverage.ts para as regras.
//
//   bun scripts/check-coverage.ts                       # contra openapi/openapi-public.json
//   bun scripts/check-coverage.ts --contract <caminho|url>
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { OPERATIONS } from "../src/operations.js";
import { checkCoverage, findUsedOperations, readContract, type CoverageConfig } from "./coverage.js";

const flag = process.argv.indexOf("--contract");
const source = flag >= 0 ? process.argv[flag + 1] : "openapi/openapi-public.json";
if (!source) throw new Error("--contract exige um caminho ou URL");

const text = /^https?:\/\//.test(source) ? await (await fetch(source)).text() : readFileSync(source, "utf8");
const contract = readContract(JSON.parse(text));
const config = JSON.parse(readFileSync("sdk-coverage.json", "utf8")) as CoverageConfig;

const resourcesDir = "src/resources";
const sources = readdirSync(resourcesDir)
  .filter((f) => f.endsWith(".ts"))
  .map((f) => readFileSync(join(resourcesDir, f), "utf8"));

const report = checkCoverage(contract, OPERATIONS, findUsedOperations(sources), config);

console.log(`Contrato: ${source}`);
console.log(`Escopo (${config.scope.tags.join(", ")}): ${report.covered}/${report.inScope} operações cobertas, ${report.excluded} excluídas.`);
if (report.outOfScopeCovered.length > 0) {
  console.log(`Fora do escopo, também cobertas: ${report.outOfScopeCovered.join(", ")}`);
}
if (report.failures.length > 0) {
  console.error(`\n${report.failures.length} falha(s):`);
  for (const failure of report.failures) console.error(`  - ${failure}`);
  process.exit(1);
}
console.log("Gate de cobertura verde.");
