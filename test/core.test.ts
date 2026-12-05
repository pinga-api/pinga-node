import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Pinga, PingaError, SdkErrorType, VERSION } from "../src/index.js";
import { client, json, mockFetch, problem, settle } from "./helpers.js";

const sent = { delivery_id: "0192f4ef-9c11-7c80-8f43-3a8eabea5d50", status: "queued" };
const params = { from: { address: "oi@exemplo.com" }, to: { address: "ana@exemplo.com" }, subject: "Oi", html: "<p>Oi</p>" };

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
});

describe("autenticação e identificação", () => {
  it("manda a chave como Bearer e o User-Agent do SDK", async () => {
    const { fetch, calls } = mockFetch(json(202, sent));
    const result = await client(fetch).emails.send(params);

    expect(result).toEqual(sent);
    const call = calls[0]!;
    expect(call.method).toBe("POST");
    expect(call.url.toString()).toBe("https://api.test/v1/emails");
    expect(call.headers.get("authorization")).toBe("Bearer pg_test_abcdefghijklmnopqrstuvwxyz012345");
    expect(call.headers.get("user-agent")).toBe(`pinga-node/${VERSION}`);
    expect(call.headers.get("content-type")).toBe("application/json");
    expect(call.body).toEqual(params);
  });

  it("lê PINGA_API_KEY e PINGA_BASE_URL do ambiente", async () => {
    vi.stubEnv("PINGA_API_KEY", "pg_live_fromenv0000000000000000000000");
    vi.stubEnv("PINGA_BASE_URL", "http://localhost:5004/");
    const { fetch, calls } = mockFetch(json(202, sent));
    await new Pinga({ fetch }).emails.send(params);

    expect(calls[0]!.headers.get("authorization")).toBe("Bearer pg_live_fromenv0000000000000000000000");
    expect(calls[0]!.url.toString()).toBe("http://localhost:5004/v1/emails");
  });

  it("recusa criar o cliente sem chave", () => {
    vi.stubEnv("PINGA_API_KEY", "");
    expect(() => new Pinga({ fetch: mockFetch().fetch })).toThrow(/PINGA_API_KEY/);
  });

  it("não deixa o header de autorização ser sobrescrito por headers da chamada", async () => {
    const { fetch, calls } = mockFetch(json(202, sent));
    await client(fetch).emails.send(params, { headers: { Authorization: "Bearer outra" } });
    expect(calls[0]!.headers.get("authorization")).toBe("Bearer pg_test_abcdefghijklmnopqrstuvwxyz012345");
  });

  it("serializa query, omite valores vazios e codifica parâmetros", async () => {
    const { fetch, calls } = mockFetch(json(202, sent));
    await client(fetch).emails.send(params, { test: true });
    expect(calls[0]!.url.search).toBe("?test=true");

    await client(fetch).emails.send(params);
    expect(calls[1]!.url.search).toBe("");
  });
});

describe("idempotência", () => {
  it("usa a chave do chamador", async () => {
    const { fetch, calls } = mockFetch(json(202, sent));
    await client(fetch).emails.send(params, { idempotencyKey: "pedido-42-recibo" });
    expect(calls[0]!.headers.get("idempotency-key")).toBe("pedido-42-recibo");
  });

  it("gera uma chave por chamada lógica", async () => {
    const { fetch, calls } = mockFetch(json(202, sent));
    const pinga = client(fetch);
    await pinga.emails.send(params);
    await pinga.emails.send(params);

    const [a, b] = calls.map((c) => c.headers.get("idempotency-key"));
    expect(a).toMatch(/^[0-9a-f-]{36}$/);
    expect(b).toMatch(/^[0-9a-f-]{36}$/);
    expect(a).not.toBe(b);
  });

  it("reaproveita a mesma chave em todas as retentativas", async () => {
    const { fetch, calls } = mockFetch(
      problem(503, "https://pinga.api.br/errors/internal"),
      new TypeError("fetch failed"),
      json(202, sent),
    );
    const result = await settle(client(fetch).emails.send(params));

    expect(result).toEqual(sent);
    expect(calls).toHaveLength(3);
    const keys = new Set(calls.map((c) => c.headers.get("idempotency-key")));
    expect(keys.size).toBe(1);
  });
});

describe("retry", () => {
  it("respeita Retry-After no 429", async () => {
    const { fetch, calls } = mockFetch(
      problem(429, "https://pinga.api.br/errors/rate-limited", {}, { "Retry-After": "7" }),
      json(202, sent),
    );
    const promise = client(fetch).emails.send(params);
    await vi.advanceTimersByTimeAsync(6_999);
    expect(calls).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(1);
    await expect(promise).resolves.toEqual(sent);
    expect(calls).toHaveLength(2);
  });

  it("aceita Retry-After como data HTTP", async () => {
    vi.setSystemTime(new Date("2026-12-05T12:00:00Z"));
    const { fetch, calls } = mockFetch(
      problem(429, "https://pinga.api.br/errors/rate-limited", {}, { "Retry-After": "Sat, 05 Dec 2026 12:00:03 GMT" }),
      json(202, sent),
    );
    const promise = client(fetch).emails.send(params);
    await vi.advanceTimersByTimeAsync(2_999);
    expect(calls).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(1);
    await expect(promise).resolves.toEqual(sent);
  });

  it("não espera um Retry-After longo demais: devolve o 429", async () => {
    const { fetch, calls } = mockFetch(problem(429, "https://pinga.api.br/errors/rate-limited", {}, { "Retry-After": "3600" }));
    await expect(settle(client(fetch).emails.send(params))).rejects.toMatchObject({ status: 429 });
    expect(calls).toHaveLength(1);
  });

  it("usa backoff exponencial com jitter no 5xx", async () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    const { fetch, calls } = mockFetch(problem(500, "x"), problem(502, "x"), json(202, sent));
    const promise = client(fetch).emails.send(params);

    await vi.advanceTimersByTimeAsync(249); // 1ª espera: 500 ms com jitter mínimo = 250
    expect(calls).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(1);
    expect(calls).toHaveLength(2);
    await vi.advanceTimersByTimeAsync(499); // 2ª espera: 1000 ms com jitter mínimo = 500
    expect(calls).toHaveLength(2);
    await vi.advanceTimersByTimeAsync(1);
    await expect(promise).resolves.toEqual(sent);
  });

  it("para depois de maxRetries e devolve o último erro", async () => {
    const { fetch, calls } = mockFetch(problem(503, "https://pinga.api.br/errors/internal"));
    await expect(settle(client(fetch, { maxRetries: 3 }).emails.send(params))).rejects.toMatchObject({ status: 503 });
    expect(calls).toHaveLength(4);
  });

  it("retenta o 409 de chave em andamento", async () => {
    const { fetch, calls } = mockFetch(problem(409, "https://pinga.api.br/errors/idempotency-in-progress"), json(202, sent));
    await expect(settle(client(fetch).emails.send(params))).resolves.toEqual(sent);
    expect(calls).toHaveLength(2);
  });

  it("não retenta erro do cliente (4xx)", async () => {
    const { fetch, calls } = mockFetch(problem(422, "https://pinga.api.br/errors/validation"));
    await expect(settle(client(fetch).emails.send(params))).rejects.toMatchObject({ status: 422 });
    expect(calls).toHaveLength(1);
  });

  it("maxRetries 0 desliga a retentativa", async () => {
    const { fetch, calls } = mockFetch(problem(503, "x"));
    await expect(settle(client(fetch).emails.send(params, { maxRetries: 0 }))).rejects.toMatchObject({ status: 503 });
    expect(calls).toHaveLength(1);
  });

  it("não retenta quando o chamador aborta", async () => {
    const controller = new AbortController();
    controller.abort();
    const { fetch, calls } = mockFetch(json(202, sent));
    await expect(settle(client(fetch).emails.send(params, { signal: controller.signal }))).rejects.toMatchObject({
      type: SdkErrorType.Aborted,
    });
    expect(calls).toHaveLength(0);
  });

  it("transforma estouro de tempo em erro de timeout e retenta", async () => {
    const hang = (call: { url: URL }) =>
      new Promise<Response>((_, reject) => {
        void call;
        setTimeout(() => reject(new DOMException("aborted", "AbortError")), 1_000);
      });
    const { fetch, calls } = mockFetch(hang);
    await expect(settle(client(fetch, { timeoutMs: 100, maxRetries: 1 }).emails.send(params))).rejects.toMatchObject({
      status: 0,
      type: SdkErrorType.Timeout,
    });
    expect(calls).toHaveLength(2);
  });
});

describe("erros", () => {
  it("expõe os campos do Problem Details", async () => {
    const { fetch } = mockFetch(
      problem(422, "https://pinga.api.br/errors/template-variables-missing", {
        title: "Variáveis obrigatórias ausentes",
        detail: "O template exige variáveis que a requisição não trouxe.",
        instance: "/v1/emails",
        error: "template_variables_missing",
        errors: { "to.email": ["Email inválido"] },
        variable_errors: [{ name: "nome", code: "missing", message: "obrigatória" }],
        campo_novo: 1,
      }),
    );
    const error = await client(fetch).emails.send(params).catch((e: unknown) => e);

    expect(error).toBeInstanceOf(PingaError);
    const e = error as PingaError;
    expect(e.status).toBe(422);
    expect(e.type).toBe("https://pinga.api.br/errors/template-variables-missing");
    expect(e.title).toBe("Variáveis obrigatórias ausentes");
    expect(e.detail).toContain("exige variáveis");
    expect(e.instance).toBe("/v1/emails");
    expect(e.traceId).toBe("trace-123");
    expect(e.code).toBe("template_variables_missing");
    expect(e.errors).toEqual({ "to.email": ["Email inválido"] });
    expect(e.variableErrors).toEqual([{ name: "nome", code: "missing", message: "obrigatória" }]);
    expect(e.message).toBe("422 Variáveis obrigatórias ausentes: O template exige variáveis que a requisição não trouxe.");
  });

  it("aguenta corpo de erro que não é JSON", async () => {
    const { fetch } = mockFetch(new Response("Bad gateway", { status: 502, statusText: "Bad Gateway" }));
    const e = (await settle(client(fetch, { maxRetries: 0 }).emails.send(params)).catch((x: unknown) => x)) as PingaError;
    expect(e.status).toBe(502);
    expect(e.type).toBe("about:blank");
    expect(e.detail).toBe("Bad gateway");
  });

  it("nunca põe a API key na mensagem do erro", async () => {
    const { fetch } = mockFetch(new TypeError("getaddrinfo ENOTFOUND api.test"));
    const e = (await settle(client(fetch).emails.send(params)).catch((x: unknown) => x)) as PingaError;
    expect(e.type).toBe(SdkErrorType.Connection);
    expect(JSON.stringify({ message: e.message, detail: e.detail })).not.toContain("pg_test_");
  });
});

describe("compatibilidade", () => {
  it("ignora campo desconhecido na resposta", async () => {
    const { fetch } = mockFetch(json(202, { ...sent, campo_que_ainda_nao_existe: { x: 1 } }));
    const result = await client(fetch).emails.send(params);
    expect(result.delivery_id).toBe(sent.delivery_id);
  });
});
