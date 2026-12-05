import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { constructWebhookEvent, PingaWebhookVerificationError, verifyWebhookSignature } from "../src/index.js";
import { client, mockFetch } from "./helpers.js";

const secret = "whsec_novo_0123456789abcdef";
const oldSecret = "whsec_antigo_0123456789abcdef";
const payload = JSON.stringify({ id: "evt_1", type: "email.delivered", created_at: "2026-12-05T12:00:00Z", data: { delivery: null } });
const t = 1_765_000_000;
const now = t * 1000;

function sign(body: string, key: string, timestamp = t): string {
  return createHmac("sha256", key).update(`${timestamp}.${body}`).digest("hex");
}

describe("verificação de webhook", () => {
  it("aceita assinatura válida", async () => {
    await expect(verifyWebhookSignature({ payload, signature: `t=${t},v1=${sign(payload, secret)}`, secret, now })).resolves.toBe(true);
  });

  it("aceita o corpo como bytes", async () => {
    const bytes = new TextEncoder().encode(payload);
    await expect(verifyWebhookSignature({ payload: bytes, signature: `t=${t},v1=${sign(payload, secret)}`, secret, now })).resolves.toBe(true);
  });

  it("recusa corpo alterado", async () => {
    const signature = `t=${t},v1=${sign(payload, secret)}`;
    await expect(verifyWebhookSignature({ payload: payload.replace("evt_1", "evt_2"), signature, secret, now })).resolves.toBe(false);
  });

  it("recusa segredo errado", async () => {
    await expect(verifyWebhookSignature({ payload, signature: `t=${t},v1=${sign(payload, "outro")}`, secret, now })).resolves.toBe(false);
  });

  it("aceita qualquer um dos segredos durante a rotação", async () => {
    const signedWithOld = `t=${t},v1=${sign(payload, oldSecret)}`;
    await expect(verifyWebhookSignature({ payload, signature: signedWithOld, secret: [secret, oldSecret], now })).resolves.toBe(true);
    await expect(verifyWebhookSignature({ payload, signature: signedWithOld, secret: [secret], now })).resolves.toBe(false);
  });

  it("aceita header com mais de um v1 e ignora esquemas desconhecidos", async () => {
    const signature = `t=${t},v2=zzz,v1=${sign(payload, "outro")},v1=${sign(payload, secret)}`;
    await expect(verifyWebhookSignature({ payload, signature, secret, now })).resolves.toBe(true);
  });

  it("respeita a tolerância de 5 minutos nos dois sentidos", async () => {
    const signature = `t=${t},v1=${sign(payload, secret)}`;
    await expect(verifyWebhookSignature({ payload, signature, secret, now: now + 300_000 })).resolves.toBe(true);
    await expect(verifyWebhookSignature({ payload, signature, secret, now: now + 301_000 })).resolves.toBe(false);
    await expect(verifyWebhookSignature({ payload, signature, secret, now: now - 301_000 })).resolves.toBe(false);
    await expect(verifyWebhookSignature({ payload, signature, secret, now: now + 600_000, toleranceSeconds: 900 })).resolves.toBe(true);
  });

  it("constructWebhookEvent devolve o evento ou explica a recusa", async () => {
    const event = await constructWebhookEvent({ payload, signature: `t=${t},v1=${sign(payload, secret)}`, secret, now });
    expect(event.type).toBe("email.delivered");

    const cases: Array<[string | null, string]> = [
      [null, "missing_signature"],
      ["v1=abc", "malformed_signature"],
      [`t=${t}`, "malformed_signature"],
      [`t=${t - 3600},v1=${sign(payload, secret, t - 3600)}`, "timestamp_out_of_tolerance"],
      [`t=${t},v1=${sign(payload, "outro")}`, "signature_mismatch"],
    ];
    for (const [signature, reason] of cases) {
      const error = await constructWebhookEvent({ payload, signature, secret, now }).catch((e: unknown) => e);
      expect(error).toBeInstanceOf(PingaWebhookVerificationError);
      expect((error as PingaWebhookVerificationError).reason).toBe(reason);
      expect((error as Error).message).not.toContain(secret);
    }
  });

  it("recusa lista de segredos vazia", async () => {
    await expect(verifyWebhookSignature({ payload, signature: `t=${t},v1=${sign(payload, secret)}`, secret: [], now })).rejects.toThrow(TypeError);
  });

  it("fica disponível no recurso webhooks do cliente", async () => {
    const pinga = client(mockFetch().fetch);
    await expect(pinga.webhooks.verifySignature({ payload, signature: `t=${t},v1=${sign(payload, secret)}`, secret, now })).resolves.toBe(true);
  });
});
