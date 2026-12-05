// Smoke de integração: o SDK de verdade contra uma API de verdade.
//
// Parametrizado por base URL. Sem PINGA_SMOKE_BASE_URL, a suíte é pulada.
//
// Contra a stack de E2E local do monorepo (`e2e/`, API em http://localhost:8080):
//
//   PINGA_SMOKE_BASE_URL=http://localhost:8080 PINGA_SMOKE_PROVISION=1 bun run smoke
//
// `PINGA_SMOKE_PROVISION=1` cria um tenant isolado pela fixture `/internal/test/organizations`,
// que só existe na stack de E2E — e o smoke recusa provisionar fora de loopback. Contra qualquer
// outro ambiente, passe a chave e o remetente:
//
//   PINGA_SMOKE_BASE_URL=... PINGA_API_KEY=pg_test_... PINGA_SMOKE_FROM=no-reply@seu-dominio \
//   PINGA_SMOKE_TO=sink@seu-dominio bun run smoke
//
// O smoke manda emails de verdade (um envio, um reenvio idempotente e um disparo de tipo de
// notificação). Fora da stack local, use um destinatário que você controla.
import { beforeAll, describe, expect, it } from "vitest";
import { Pinga, PingaError } from "../../src/index.js";

const baseUrl = process.env.PINGA_SMOKE_BASE_URL;
const runId = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

interface Tenant {
  apiKey: string;
  from: string;
  to: string;
}

async function provision(url: string): Promise<Tenant> {
  const host = new URL(url).hostname;
  if (!["localhost", "127.0.0.1", "::1", "[::1]"].includes(host)) {
    throw new Error(`PINGA_SMOKE_PROVISION só roda contra loopback, não contra ${host}`);
  }
  const response = await fetch(`${url}/internal/test/organizations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: `SDK smoke ${runId}`, slug: `sdk-smoke-${runId}`, plan: "growth" }),
  });
  if (response.status !== 201) {
    throw new Error(`Provisionamento falhou: ${response.status}`);
  }
  const body = (await response.json()) as { org: { default_sender_email: string }; api_key: { plaintext: string } };
  return { apiKey: body.api_key.plaintext, from: body.org.default_sender_email, to: `sdk-smoke-${runId}@example.com` };
}

async function waitFor<T>(label: string, read: () => Promise<T>, done: (value: T) => boolean, timeoutMs = 30_000): Promise<T> {
  const deadline = Date.now() + timeoutMs;
  for (;;) {
    const value = await read();
    if (done(value)) return value;
    if (Date.now() > deadline) throw new Error(`Tempo esgotado esperando ${label}: ${JSON.stringify(value)}`);
    await new Promise((r) => setTimeout(r, 500));
  }
}

describe.skipIf(!baseUrl)("smoke contra a API", () => {
  let pinga: Pinga;
  let tenant: Tenant;
  let templateId: string;
  const slug = `sdk_smoke_${runId}`;

  beforeAll(async () => {
    const url = (baseUrl as string).replace(/\/+$/, "");
    if (process.env.PINGA_SMOKE_PROVISION === "1") {
      tenant = await provision(url);
    } else {
      const apiKey = process.env.PINGA_API_KEY;
      const from = process.env.PINGA_SMOKE_FROM;
      const to = process.env.PINGA_SMOKE_TO;
      if (!apiKey || !from || !to) {
        throw new Error("Sem PINGA_SMOKE_PROVISION=1, defina PINGA_API_KEY, PINGA_SMOKE_FROM e PINGA_SMOKE_TO.");
      }
      tenant = { apiKey, from, to };
    }
    pinga = new Pinga({ apiKey: tenant.apiKey, baseUrl: url });
  });

  it("cria e publica um template", async () => {
    const created = await pinga.templates.create({
      slug,
      name: `SDK smoke ${runId}`,
      from_address: tenant.from,
      subject: "Oi {{ nome }}",
      body: "<p>Oi {{ nome }}, este é o smoke do SDK.</p>",
    });
    templateId = created.id;

    await pinga.templates.update(templateId, { subject: "Olá {{ nome }}" });
    const published = await pinga.templates.publish(templateId, { change_summary: "smoke" });
    expect(published.id).toBe(templateId);

    const bySlug = await pinga.templates.getBySlug(slug);
    expect(bySlug.id).toBe(templateId);

    const versions: number[] = [];
    for await (const version of pinga.templates.listVersions(templateId, { limit: 1 })) {
      if (typeof version.version === "number") versions.push(version.version);
    }
    expect(versions.sort()).toEqual([1, 2]);
  });

  it("envia, reaproveita a chave de idempotência e acompanha a entrega", async () => {
    const params = {
      template: { slug },
      recipient: { email: tenant.to, name: "Smoke" },
      variables: { nome: "Smoke" },
      category: "transactional",
    };
    const idempotencyKey = `sdk-smoke-${runId}`;
    const first = await pinga.emails.send(params, { idempotencyKey });
    const replay = await pinga.emails.send(params, { idempotencyKey });
    expect(replay.delivery_id).toBe(first.delivery_id);

    const delivery = await waitFor(
      "a entrega sair da fila",
      () => pinga.deliveries.get(first.delivery_id),
      (d) => d.status !== "queued",
    );
    expect(["sent", "delivered"]).toContain(delivery.status);

    const page = await pinga.deliveries.list({ recipient_email: tenant.to, limit: 10 });
    expect(page.data.map((d) => d.id)).toContain(first.delivery_id);
  });

  it("dispara um tipo de notificação", async () => {
    const typeSlug = `sdk-smoke-${runId}`;
    await pinga.notifications.create({
      slug: typeSlug,
      name: "SDK smoke",
      is_active: true,
      channels: [{ channel: "email", template_id: templateId }],
    } as never);

    const triggered = await pinga.notifications.trigger(typeSlug, { recipient: { email: tenant.to }, variables: { nome: "Smoke" } });
    expect(triggered).toBeTruthy();

    const listed: string[] = [];
    for await (const type of pinga.notifications.list()) listed.push(type.slug);
    expect(listed).toContain(typeSlug);
  });

  it("gerencia supressões", async () => {
    const email = `suprimido-${runId}@example.com`;
    await pinga.suppressions.create({ email, reason: "manual" });
    const page = await pinga.suppressions.list({ search: email });
    expect(page.data.map((s) => s.email)).toContain(email);
    await pinga.suppressions.delete(email);
  });

  it("gerencia webhooks", async () => {
    const created = await pinga.webhooks.create({ url: `https://example.com/sdk-smoke/${runId}`, events: ["email.delivered"] });
    expect(created.secret).toMatch(/^whsec_/);
    const fetched = await pinga.webhooks.get(created.webhook.id);
    expect(fetched.webhook.id).toBe(created.webhook.id);
    await pinga.webhooks.delete(created.webhook.id);
  });

  it("devolve Problem Details como PingaError", async () => {
    const error = await pinga.templates.get("00000000-0000-7000-8000-000000000000").catch((e: unknown) => e);
    expect(error).toBeInstanceOf(PingaError);
    const e = error as PingaError;
    expect(e.status).toBe(404);
    expect(e.type).toMatch(/^https:\/\/pinga\.api\.br\/errors\//);
    expect(e.traceId).toBeTruthy();
  });

  it("recusa chave inválida com 401", async () => {
    const anonymous = new Pinga({ apiKey: "pg_test_invalidinvalidinvalidinvalid00", baseUrl: (baseUrl as string).replace(/\/+$/, "") });
    const error = await anonymous.deliveries.list().catch((e: unknown) => e);
    expect(error).toBeInstanceOf(PingaError);
    expect((error as PingaError).status).toBe(401);
    expect((error as PingaError).message).not.toContain("pg_test_invalid");
  });
});
