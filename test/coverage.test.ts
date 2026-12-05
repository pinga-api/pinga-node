import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { checkCoverage, findUsedOperations, readContract, type CoverageConfig } from "../scripts/coverage.js";
import { OPERATIONS } from "../src/operations.js";

const contract = readContract({
  paths: {
    "/v1/emails": {
      post: { operationId: "sendEmail", tags: ["Envio"], parameters: [{ name: "Idempotency-Key", in: "header" }] },
    },
    "/v1/suppressions": {
      get: { operationId: "listSuppressions", tags: ["Supressões"] },
      post: { operationId: "createSuppression", tags: ["Supressões"] },
    },
    "/v1/campaigns": { get: { operationId: "listCampaigns", tags: ["Campanhas"] } },
  },
});
const config: CoverageConfig = { scope: { tags: ["Envio", "Supressões"] }, exclusions: [] };
const registry = {
  sendEmail: { method: "POST", path: "/v1/emails", idempotent: true },
  listSuppressions: { method: "GET", path: "/v1/suppressions", idempotent: false },
  createSuppression: { method: "POST", path: "/v1/suppressions", idempotent: false },
};
const used = new Set(Object.keys(registry));

describe("gate de cobertura", () => {
  it("passa com o escopo inteiro coberto", () => {
    const report = checkCoverage(contract, registry, used, config);
    expect(report.failures).toEqual([]);
    expect(report).toMatchObject({ inScope: 3, covered: 3 });
  });

  it("falha com operação do escopo sem método", () => {
    const { createSuppression: _, ...partial } = registry;
    const report = checkCoverage(contract, partial, new Set(Object.keys(partial)), config);
    expect(report.failures).toEqual([expect.stringContaining("createSuppression (POST /v1/suppressions, Supressões): operação do escopo sem método")]);
  });

  it("aceita exclusão justificada e recusa exclusão sem motivo ou vencida", () => {
    const { createSuppression: _, ...partial } = registry;
    const usedPartial = new Set(Object.keys(partial));
    const ok = checkCoverage(contract, partial, usedPartial, { ...config, exclusions: [{ operationId: "createSuppression", reason: "entra na 0.3" }] });
    expect(ok.failures).toEqual([]);
    expect(ok.excluded).toBe(1);

    const blank = checkCoverage(contract, partial, usedPartial, { ...config, exclusions: [{ operationId: "createSuppression", reason: " " }] });
    expect(blank.failures).toEqual([expect.stringContaining("exclusão sem motivo")]);

    const stale = checkCoverage(contract, registry, used, {
      ...config,
      exclusions: [
        { operationId: "createSuppression", reason: "x" },
        { operationId: "removida", reason: "x" },
        { operationId: "listCampaigns", reason: "x" },
      ],
    });
    expect(stale.failures).toEqual([
      expect.stringContaining("createSuppression: excluída, mas o SDK já a cobre"),
      expect.stringContaining("removida: exclusão de uma operação que não existe mais"),
      expect.stringContaining("listCampaigns: exclusão de uma operação fora do escopo"),
    ]);
  });

  it("falha com método para operação que saiu do contrato", () => {
    const withGhost = { ...registry, getSuppression: { method: "GET", path: "/v1/suppressions/{id}", idempotent: false } };
    const report = checkCoverage(contract, withGhost, new Set(Object.keys(withGhost)), config);
    expect(report.failures).toEqual([expect.stringContaining("getSuppression: o SDK tem método para uma operação que não existe mais")]);
  });

  it("falha quando método, path ou idempotência divergem", () => {
    const drifted = {
      ...registry,
      sendEmail: { method: "POST", path: "/v1/email", idempotent: false },
    };
    const report = checkCoverage(contract, drifted, used, config);
    expect(report.failures).toEqual([
      expect.stringContaining("o SDK chama POST /v1/email, o contrato diz POST /v1/emails"),
      expect.stringContaining("o SDK não manda Idempotency-Key, o contrato declara o header"),
    ]);
  });

  it("falha com entrada de registro que nenhum método usa, e com tag de escopo inexistente", () => {
    const report = checkCoverage(contract, registry, new Set(["sendEmail", "listSuppressions"]), {
      ...config,
      scope: { tags: [...config.scope.tags, "Inexistente"] },
    });
    expect(report.failures).toEqual([
      expect.stringContaining('Tag de escopo "Inexistente"'),
      expect.stringContaining("createSuppression: está no registro, mas nenhum método do SDK a chama"),
    ]);
  });

  it("acha os operationIds chamados pelos recursos", () => {
    const used = findUsedOperations([
      'return this.http.request("getDelivery", { path: { id } });',
      'return this.http.paginate<Foo>(\n  "listDeliveries", {});',
    ]);
    expect([...used].sort()).toEqual(["getDelivery", "listDeliveries"]);
  });

  it("o SDK está verde contra o contrato vendorizado", () => {
    const real = readContract(JSON.parse(readFileSync("openapi/openapi-public.json", "utf8")));
    const realConfig = JSON.parse(readFileSync("sdk-coverage.json", "utf8")) as CoverageConfig;
    const report = checkCoverage(real, OPERATIONS, new Set(Object.keys(OPERATIONS)), realConfig);
    expect(report.failures).toEqual([]);
    expect(report.covered).toBe(42);
  });
});
