// Verificação de `X-Webhook-Signature` (`t=<unix>,v1=<hmac-sha256 hex>`).
//
// A assinatura é o HMAC-SHA256 de `{t}.{corpo bruto}` com o segredo do webhook. Usa WebCrypto
// (`crypto.subtle`), presente em Node 20+, Bun e Workers. A comparação é a do próprio
// `crypto.subtle.verify`, em tempo constante.

/** Tolerância padrão entre o `t` da assinatura e o relógio local: 5 minutos. */
export const DEFAULT_WEBHOOK_TOLERANCE_SECONDS = 300;

export interface VerifyWebhookOptions {
  /** Corpo **bruto** da requisição, exatamente como chegou. JSON re-serializado não confere. */
  payload: string | Uint8Array | ArrayBuffer;
  /** Valor do header `X-Webhook-Signature`. */
  signature: string | null | undefined;
  /**
   * Segredo do webhook (`whsec_...`). Durante uma rotação, passe o novo e o antigo: a rotação não
   * tem janela de graça no servidor, e aceitar os dois por alguns minutos evita perder entregas.
   */
  secret: string | readonly string[];
  /** Diferença máxima, em segundos, entre `t` e o relógio local. Padrão 300. */
  toleranceSeconds?: number | undefined;
  /** Relógio usado na checagem de tolerância (para testes). Padrão: agora. */
  now?: Date | number | undefined;
}

/** Envelope comum a todo evento de webhook. Campos novos podem aparecer a qualquer momento. */
export interface WebhookEvent<TData = WebhookEventData> {
  id: string;
  /** Ex.: `email.delivered`, `email.bounced`, `test`. Trate tipo desconhecido com tolerância. */
  type: string;
  created_at: string;
  api_version?: string;
  data: TData;
}

export interface WebhookEventData {
  delivery: WebhookDelivery | null;
  event?: {
    id: string;
    type: string;
    occurred_at: string;
    provider_event_id?: string | null;
    data?: Record<string, string>;
    channel?: string;
  } | null;
  [key: string]: unknown;
}

export interface WebhookDelivery {
  id: string;
  status: string;
  channel?: string;
  from_address?: string | null;
  from_name?: string | null;
  subject?: string | null;
  recipient?: { email: string; name?: string | null } | null;
  template?: { id: string; slug: string; version: number } | null;
  notification_type?: { id: string; slug: string } | null;
  failure_reason?: string | null;
  metadata?: Record<string, string>;
  created_at?: string;
  sent_at?: string | null;
  [key: string]: unknown;
}

export type WebhookVerificationFailure = "missing_signature" | "malformed_signature" | "timestamp_out_of_tolerance" | "signature_mismatch";

/** A assinatura não confere. `reason` diz por quê; nunca carrega o segredo. */
export class PingaWebhookVerificationError extends Error {
  readonly reason: WebhookVerificationFailure;

  constructor(reason: WebhookVerificationFailure) {
    super(MESSAGES[reason]);
    this.name = "PingaWebhookVerificationError";
    this.reason = reason;
  }
}

const MESSAGES: Record<WebhookVerificationFailure, string> = {
  missing_signature: "Header X-Webhook-Signature ausente",
  malformed_signature: "Header X-Webhook-Signature malformado: esperado t=<unix>,v1=<hex>",
  timestamp_out_of_tolerance: "Timestamp da assinatura fora da tolerância (possível replay)",
  signature_mismatch: "Assinatura não confere com nenhum dos segredos",
};

const encoder = new TextEncoder();

/** `true` se a assinatura confere com algum dos segredos dentro da tolerância. */
export async function verifyWebhookSignature(options: VerifyWebhookOptions): Promise<boolean> {
  return (await check(options)) === undefined;
}

/**
 * Verifica a assinatura e devolve o evento já interpretado. Lança `PingaWebhookVerificationError`
 * quando não confere.
 *
 * ```ts
 * const event = await constructWebhookEvent({
 *   payload: await request.text(),
 *   signature: request.headers.get("X-Webhook-Signature"),
 *   secret: env.PINGA_WEBHOOK_SECRET,
 * });
 * ```
 */
export async function constructWebhookEvent<TData = WebhookEventData>(options: VerifyWebhookOptions): Promise<WebhookEvent<TData>> {
  const failure = await check(options);
  if (failure !== undefined) {
    throw new PingaWebhookVerificationError(failure);
  }
  const text = typeof options.payload === "string" ? options.payload : new TextDecoder().decode(options.payload);
  return JSON.parse(text) as WebhookEvent<TData>;
}

async function check(options: VerifyWebhookOptions): Promise<WebhookVerificationFailure | undefined> {
  if (!options.signature) return "missing_signature";

  const parsed = parseSignatureHeader(options.signature);
  if (parsed === undefined) return "malformed_signature";

  const tolerance = options.toleranceSeconds ?? DEFAULT_WEBHOOK_TOLERANCE_SECONDS;
  const nowSeconds = (options.now === undefined ? Date.now() : typeof options.now === "number" ? options.now : options.now.getTime()) / 1000;
  if (Math.abs(nowSeconds - parsed.timestamp) > tolerance) return "timestamp_out_of_tolerance";

  const secrets = (typeof options.secret === "string" ? [options.secret] : [...options.secret]).filter((s) => s.length > 0);
  if (secrets.length === 0) throw new TypeError("Nenhum segredo de webhook informado.");

  const signed = concat(encoder.encode(`${parsed.timestamp}.`), toBytes(options.payload));
  // Confere todas as combinações em vez de parar na primeira, para o tempo não depender de qual
  // segredo (ou qual `v1`) bateu.
  let matched = false;
  for (const secret of secrets) {
    const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
    for (const signature of parsed.signatures) {
      if (await crypto.subtle.verify("HMAC", key, signature, signed)) matched = true;
    }
  }
  return matched ? undefined : "signature_mismatch";
}

interface ParsedSignature {
  timestamp: number;
  signatures: Uint8Array<ArrayBuffer>[];
}

/** Lê `t=<unix>,v1=<hex>[,v1=<hex>...]`. Esquemas desconhecidos (`v2=`) são ignorados. */
function parseSignatureHeader(header: string): ParsedSignature | undefined {
  let timestamp: number | undefined;
  const signatures: Uint8Array<ArrayBuffer>[] = [];
  for (const part of header.split(",")) {
    const index = part.indexOf("=");
    if (index < 0) continue;
    const key = part.slice(0, index).trim();
    const value = part.slice(index + 1).trim();
    if (key === "t" && /^\d+$/.test(value)) {
      timestamp = Number(value);
    } else if (key === "v1" && /^[0-9a-fA-F]{64}$/.test(value)) {
      signatures.push(hexToBytes(value));
    }
  }
  if (timestamp === undefined || signatures.length === 0) return undefined;
  return { timestamp, signatures };
}

function hexToBytes(hex: string): Uint8Array<ArrayBuffer> {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

function toBytes(payload: string | Uint8Array | ArrayBuffer): Uint8Array {
  if (typeof payload === "string") return encoder.encode(payload);
  return payload instanceof Uint8Array ? payload : new Uint8Array(payload);
}

function concat(a: Uint8Array, b: Uint8Array): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(a.length + b.length);
  out.set(a, 0);
  out.set(b, a.length);
  return out;
}
