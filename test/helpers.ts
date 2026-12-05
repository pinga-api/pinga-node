import { vi } from "vitest";
import { Pinga, type PingaOptions } from "../src/index.js";

export interface RecordedCall {
  url: URL;
  method: string;
  headers: Headers;
  body: unknown;
}

type Responder = (call: RecordedCall) => Response | Promise<Response>;

/** `fetch` falso que devolve as respostas em ordem e registra cada chamada. */
export function mockFetch(...responders: Array<Response | Responder | Error>) {
  const calls: RecordedCall[] = [];
  const fn = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const call: RecordedCall = {
      url: new URL(String(input)),
      method: init?.method ?? "GET",
      headers: new Headers(init?.headers),
      body: typeof init?.body === "string" ? JSON.parse(init.body) : undefined,
    };
    calls.push(call);
    const next = responders[Math.min(calls.length - 1, responders.length - 1)];
    if (next === undefined) throw new Error("mockFetch sem resposta configurada");
    if (next instanceof Error) throw next;
    return typeof next === "function" ? next(call) : next.clone();
  });
  return { fetch: fn as unknown as typeof fetch, calls };
}

export function json(status: number, body: unknown, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": status >= 400 ? "application/problem+json" : "application/json", ...headers },
  });
}

export function problem(status: number, type: string, extra: Record<string, unknown> = {}, headers: Record<string, string> = {}) {
  return json(status, { type, title: `Erro ${status}`, status, trace_id: "trace-123", ...extra }, headers);
}

export function client(fetchImpl: typeof fetch, options: PingaOptions = {}) {
  return new Pinga({ apiKey: "pg_test_abcdefghijklmnopqrstuvwxyz012345", baseUrl: "https://api.test", fetch: fetchImpl, ...options });
}

/** Roda a promessa até o fim avançando os timers falsos do backoff. */
export async function settle<T>(promise: Promise<T>): Promise<T> {
  const guarded = promise.then(
    (value) => ({ ok: true as const, value }),
    (error: unknown) => ({ ok: false as const, error }),
  );
  await vi.runAllTimersAsync();
  const result = await guarded;
  if (result.ok) return result.value;
  throw result.error;
}
