import { describe, expect, it } from "vitest";
import { OPERATIONS, type OperationId } from "../src/operations.js";
import { PingaError, type Pinga } from "../src/index.js";
import { client, json, mockFetch, problem } from "./helpers.js";

const ID = "0192f4ef-9c11-7c80-8f43-3a8eabea5d50";

/** Cada método público do SDK, a chamada que ele faz e o path concreto esperado. */
const cases: Array<[OperationId, (p: Pinga) => PromiseLike<unknown>, string]> = [
  ["sendEmail", (p) => p.emails.send({ to: { address: "a@b.com" } }), "/v1/emails"],
  ["validateEmail", (p) => p.emails.validate("a@b.com"), "/v1/emails/validate"],

  ["createNotificationType", (p) => p.notifications.create({ slug: "brinde", name: "Brinde" } as never), "/v1/notifications"],
  ["listNotificationTypes", (p) => p.notifications.list(), "/v1/notifications"],
  ["getNotificationType", (p) => p.notifications.get("brinde"), "/v1/notifications/brinde"],
  ["updateNotificationType", (p) => p.notifications.update("brinde", {} as never), "/v1/notifications/brinde"],
  ["deleteNotificationType", (p) => p.notifications.delete("brinde"), "/v1/notifications/brinde"],
  ["triggerNotification", (p) => p.notifications.trigger("brinde", { recipient: { email: "a@b.com" } } as never), "/v1/notifications/brinde/trigger"],

  ["createTemplate", (p) => p.templates.create({} as never), "/v1/templates"],
  ["listTemplates", (p) => p.templates.list(), "/v1/templates"],
  ["getTemplate", (p) => p.templates.get(ID), `/v1/templates/${ID}`],
  ["getTemplateBySlug", (p) => p.templates.getBySlug("recibo"), "/v1/templates/by-slug/recibo"],
  ["updateTemplate", (p) => p.templates.update(ID, {} as never), `/v1/templates/${ID}`],
  ["deleteTemplate", (p) => p.templates.delete(ID, { reason: "x" }, { force: true }), `/v1/templates/${ID}`],
  ["getTemplateDeletionPreflight", (p) => p.templates.deletionPreflight(ID), `/v1/templates/${ID}/deletion-preflight`],
  ["listTemplateVersions", (p) => p.templates.listVersions(ID), `/v1/templates/${ID}/versions`],
  ["publishTemplate", (p) => p.templates.publish(ID), `/v1/templates/${ID}/publish`],
  ["discardTemplateDraft", (p) => p.templates.discardDraft(ID), `/v1/templates/${ID}/draft`],
  ["archiveTemplate", (p) => p.templates.archive(ID), `/v1/templates/${ID}/archive`],
  ["unarchiveTemplate", (p) => p.templates.unarchive(ID), `/v1/templates/${ID}/unarchive`],
  ["previewTemplate", (p) => p.templates.preview(ID, { variables: { nome: "Ana" } }, { use_draft: true }), `/v1/templates/${ID}/preview`],
  ["diffTemplateVersion", (p) => p.templates.diffVersion(ID, 2, { against: 1 } as never), `/v1/templates/${ID}/versions/2/diff`],
  ["restoreTemplateVersion", (p) => p.templates.restoreVersion(ID, 1), `/v1/templates/${ID}/versions/1/restore`],
  ["exportTemplate", (p) => p.templates.export(ID), `/v1/templates/${ID}/export`],
  ["exportTemplateVersion", (p) => p.templates.exportVersion(ID, 3), `/v1/templates/${ID}/versions/3/export`],
  ["importTemplate", (p) => p.templates.import({} as never, { slug: "copia" }), "/v1/templates/import"],

  ["listDeliveries", (p) => p.deliveries.list(), "/v1/deliveries"],
  ["getDelivery", (p) => p.deliveries.get(ID), `/v1/deliveries/${ID}`],
  ["resendDelivery", (p) => p.deliveries.resend(ID), `/v1/deliveries/${ID}/resend`],
  ["listDeliveryWebhookAttempts", (p) => p.deliveries.listWebhookAttempts(ID), `/v1/deliveries/${ID}/webhook-attempts`],

  ["createWebhook", (p) => p.webhooks.create({ url: "https://x.test", events: ["email.delivered"] } as never), "/v1/webhooks"],
  ["listWebhooks", (p) => p.webhooks.list(), "/v1/webhooks"],
  ["getWebhook", (p) => p.webhooks.get(ID), `/v1/webhooks/${ID}`],
  ["updateWebhook", (p) => p.webhooks.update(ID, {} as never), `/v1/webhooks/${ID}`],
  ["deleteWebhook", (p) => p.webhooks.delete(ID), `/v1/webhooks/${ID}`],
  ["rotateWebhookSecret", (p) => p.webhooks.rotateSecret(ID), `/v1/webhooks/${ID}/rotate-secret`],
  ["testWebhook", (p) => p.webhooks.test(ID), `/v1/webhooks/${ID}/test`],
  ["listWebhookAttempts", (p) => p.webhooks.listAttempts(ID), `/v1/webhooks/${ID}/attempts`],
  ["reactivateWebhook", (p) => p.webhooks.reactivate(ID), `/v1/webhooks/${ID}/reactivate`],
  ["replayFailedWebhookAttempts", (p) => p.webhooks.replayFailed(ID, { max: 10 }), `/v1/webhooks/${ID}/replay-failed`],

  ["createSuppression", (p) => p.suppressions.create({ email: "a@b.com", reason: "manual" }), "/v1/suppressions"],
  ["listSuppressions", (p) => p.suppressions.list(), "/v1/suppressions"],
  ["deleteSuppression", (p) => p.suppressions.delete("ana+teste@exemplo.com"), "/v1/suppressions/ana%2Bteste%40exemplo.com"],
];

describe("recursos", () => {
  it("cobrem todas as operações do registro, uma vez cada", () => {
    const covered = cases.map(([id]) => id).sort();
    expect(covered).toEqual((Object.keys(OPERATIONS) as OperationId[]).sort());
  });

  it.each(cases)("%s chama método e path do contrato", async (operationId, call, path) => {
    const { fetch, calls } = mockFetch(json(200, { data: [], has_more: false }));
    await call(client(fetch));

    const spec = OPERATIONS[operationId];
    expect(calls).toHaveLength(1);
    expect(calls[0]!.method).toBe(spec.method);
    expect(calls[0]!.url.pathname).toBe(path);
    expect(calls[0]!.headers.has("idempotency-key")).toBe(spec.idempotent);
  });

  it("separa query e corpo nas operações que têm os dois", async () => {
    const { fetch, calls } = mockFetch(json(200, {}));
    const pinga = client(fetch);
    await pinga.templates.preview(ID, { variables: { nome: "Ana" } }, { version: 2 });
    await pinga.templates.delete(ID, { reason: "limpeza" }, { force: true });
    await pinga.templates.import({ version: "1" } as never, { slug: "copia", name: "Cópia" });

    expect(calls[0]!.url.search).toBe("?version=2");
    expect(calls[0]!.body).toEqual({ variables: { nome: "Ana" } });
    expect(calls[1]!.url.search).toBe("?force=true");
    expect(calls[1]!.body).toEqual({ reason: "limpeza" });
    expect(Object.fromEntries(calls[2]!.url.searchParams)).toEqual({ slug: "copia", name: "Cópia" });
  });

  it("serializa datas da query em ISO 8601", async () => {
    const { fetch, calls } = mockFetch(json(200, { data: [], has_more: false }));
    await client(fetch).deliveries.list({ created_after: new Date("2026-12-01T00:00:00Z") });
    expect(calls[0]!.url.searchParams.get("created_after")).toBe("2026-12-01T00:00:00.000Z");
  });

  it("recusa Idempotency-Key em operação que não a aceita", async () => {
    const { fetch, calls } = mockFetch();
    await expect(client(fetch).webhooks.create({} as never, { idempotencyKey: "x" })).rejects.toThrow(/não aceita Idempotency-Key/);
    expect(calls).toHaveLength(0);
  });

  it("não retenta escrita sem Idempotency-Key", async () => {
    const { fetch, calls } = mockFetch(json(503, { type: "x", status: 503 }));
    await expect(client(fetch).webhooks.create({} as never)).rejects.toMatchObject({ status: 503 });
    expect(calls).toHaveLength(1);
  });

  it("devolve undefined no 204", async () => {
    const { fetch } = mockFetch(new Response(null, { status: 204 }));
    await expect(client(fetch).suppressions.delete("a@b.com")).resolves.toBeUndefined();
  });
});

describe("emails.validate", () => {
  it.each([
    [{ email: "ana@exemplo.com.br", result: "deliverable", reason: null, suggestion: null }],
    [{ email: "ana@exemplo", result: "undeliverable", reason: "invalid_syntax", suggestion: null }],
    [{ email: "ana@gmial.com", result: "undeliverable", reason: "likely_typo", suggestion: "ana@gmail.com" }],
    [{ email: "ana@sem-mx.test", result: "undeliverable", reason: "undeliverable_domain", suggestion: null }],
    [{ email: "ana@lento.test", result: "unknown", reason: null, suggestion: null }],
  ])("devolve o veredito como resposta normal: %o", async (body) => {
    const { fetch, calls } = mockFetch(json(200, body));
    await expect(client(fetch).emails.validate(body.email)).resolves.toEqual(body);

    expect(calls).toHaveLength(1);
    expect(calls[0]!.method).toBe("POST");
    expect(calls[0]!.url.pathname).toBe("/v1/emails/validate");
    expect(calls[0]!.body).toEqual({ email: body.email });
    expect(calls[0]!.headers.has("idempotency-key")).toBe(false);
  });

  it("aceita um result que o SDK ainda não conhece", async () => {
    const { fetch } = mockFetch(json(200, { email: "a@b.com", result: "risky", reason: "catch_all", suggestion: null }));
    const validation = await client(fetch).emails.validate("a@b.com");
    expect(validation.result).toBe("risky");
  });

  it("repassa as opções de requisição", async () => {
    const controller = new AbortController();
    const { fetch, calls } = mockFetch(json(200, { email: "a@b.com", result: "deliverable", reason: null, suggestion: null }));
    await client(fetch).emails.validate("a@b.com", { signal: controller.signal, headers: { "X-Trace": "abc" } });
    expect(calls[0]!.headers.get("x-trace")).toBe("abc");
  });

  it("recusa Idempotency-Key, porque a operação não grava nada", async () => {
    const { fetch, calls } = mockFetch();
    await expect(client(fetch).emails.validate("a@b.com", { idempotencyKey: "x" })).rejects.toThrow(/não aceita Idempotency-Key/);
    expect(calls).toHaveLength(0);
  });

  it("transforma o 422 de requisição malformada em PingaError", async () => {
    const { fetch, calls } = mockFetch(
      problem(422, "https://pinga.api.br/errors/validation", { errors: { email: ["O campo email é obrigatório."] } }),
    );
    const error = await client(fetch).emails.validate("").catch((e: unknown) => e);

    expect(error).toBeInstanceOf(PingaError);
    expect(error).toMatchObject({
      status: 422,
      type: "https://pinga.api.br/errors/validation",
      traceId: "trace-123",
      errors: { email: ["O campo email é obrigatório."] },
    });
    expect(calls).toHaveLength(1);
  });
});
