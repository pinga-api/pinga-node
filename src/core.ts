import { PingaError, SdkErrorType, tryParseJson } from "./errors.js";
import { OPERATIONS, type OperationId, type OperationSpec } from "./operations.js";
import { PagePromise, type CursorPageResponse } from "./pagination.js";
import { VERSION } from "./version.js";

export const DEFAULT_BASE_URL = "https://api.pinga.api.br";
const DEFAULT_TIMEOUT_MS = 30_000;
const DEFAULT_MAX_RETRIES = 2;
const BASE_DELAY_MS = 500;
const MAX_DELAY_MS = 8_000;
/** `Retry-After` acima disso não é esperado: o erro sobe para o chamador decidir. */
const MAX_RETRY_AFTER_MS = 60_000;
const IDEMPOTENCY_IN_PROGRESS = "https://pinga.api.br/errors/idempotency-in-progress";

export interface PingaOptions {
  /** API key (`pg_live_...` ou `pg_test_...`). Sem ela, o SDK lê `PINGA_API_KEY` do ambiente. */
  apiKey?: string | undefined;
  /** Padrão `https://api.pinga.api.br`, ou `PINGA_BASE_URL` do ambiente. */
  baseUrl?: string | undefined;
  /** Retentativas automáticas por chamada (padrão 2). Só valem para operação idempotente. */
  maxRetries?: number | undefined;
  /** Tempo máximo de cada tentativa, em milissegundos (padrão 30000). */
  timeoutMs?: number | undefined;
  /** Implementação de `fetch` (padrão: a global). */
  fetch?: typeof fetch | undefined;
  /** Headers enviados em toda requisição. */
  defaultHeaders?: Record<string, string> | undefined;
}

export interface RequestOptions {
  /**
   * Chave de idempotência desta chamada. Prefira uma derivada do seu domínio (ex.: `pedido-123-recibo`):
   * ela protege também contra o reenvio do seu próprio processo. Sem ela, o SDK gera uma por chamada
   * e reaproveita a mesma em todas as retentativas.
   */
  idempotencyKey?: string | undefined;
  maxRetries?: number | undefined;
  timeoutMs?: number | undefined;
  signal?: AbortSignal | undefined;
  headers?: Record<string, string> | undefined;
}

export type QueryValue = string | number | boolean | Date | null | undefined | ReadonlyArray<string | number | boolean>;

export interface CallArgs {
  path?: Record<string, string | number>;
  query?: object | undefined;
  body?: unknown;
  options?: RequestOptions | undefined;
}

export class HttpClient {
  readonly baseUrl: string;
  private readonly apiKey: string;
  private readonly maxRetries: number;
  private readonly timeoutMs: number;
  private readonly fetchImpl: typeof fetch;
  private readonly defaultHeaders: Record<string, string>;

  constructor(options: PingaOptions = {}) {
    const apiKey = options.apiKey ?? readEnv("PINGA_API_KEY");
    if (!apiKey) {
      throw new Error("API key ausente: passe `apiKey` ao criar o cliente ou defina PINGA_API_KEY.");
    }
    this.apiKey = apiKey;
    this.baseUrl = (options.baseUrl ?? readEnv("PINGA_BASE_URL") ?? DEFAULT_BASE_URL).replace(/\/+$/, "");
    this.maxRetries = options.maxRetries ?? DEFAULT_MAX_RETRIES;
    this.timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    const fetchImpl = options.fetch ?? globalThis.fetch;
    if (typeof fetchImpl !== "function") {
      throw new Error("fetch indisponível neste runtime: passe `fetch` nas opções do cliente.");
    }
    // `fetch` solto perde o `this` em alguns runtimes (Workers): amarra no globalThis.
    this.fetchImpl = options.fetch ?? fetchImpl.bind(globalThis);
    this.defaultHeaders = { ...options.defaultHeaders };
  }

  async request<T>(operationId: OperationId, args: CallArgs = {}): Promise<T> {
    const spec: OperationSpec = OPERATIONS[operationId];
    const options = args.options ?? {};

    if (options.idempotencyKey !== undefined && !spec.idempotent) {
      throw new TypeError(`A operação ${operationId} não aceita Idempotency-Key.`);
    }

    const url = this.buildUrl(spec.path, args.path, args.query);
    const headers: Record<string, string> = {
      Accept: "application/json",
      "User-Agent": `pinga-node/${VERSION}`,
      ...this.defaultHeaders,
      ...options.headers,
      Authorization: `Bearer ${this.apiKey}`,
    };
    // Uma chave por chamada lógica, decidida antes do laço: toda retentativa reusa a mesma, e é
    // isso que impede o reenvio de virar um segundo email.
    if (spec.idempotent) {
      headers["Idempotency-Key"] = options.idempotencyKey ?? globalThis.crypto.randomUUID();
    }
    let body: string | undefined;
    if (args.body !== undefined) {
      headers["Content-Type"] = "application/json";
      body = JSON.stringify(args.body);
    }

    const retryable = spec.method === "GET" || spec.idempotent;
    const maxRetries = retryable ? Math.max(0, options.maxRetries ?? this.maxRetries) : 0;
    const timeoutMs = options.timeoutMs ?? this.timeoutMs;

    for (let attempt = 0; ; attempt++) {
      const canRetry = attempt < maxRetries;
      let response: Response;
      try {
        response = await this.fetchWithTimeout(url, { method: spec.method, headers, body }, timeoutMs, options.signal);
      } catch (error) {
        if (error instanceof PingaError && error.type !== SdkErrorType.Aborted && canRetry) {
          await sleep(backoffMs(attempt), options.signal);
          continue;
        }
        throw error;
      }

      const text = await response.text();
      if (response.ok) {
        return parseSuccess<T>(response, text);
      }

      const error = PingaError.fromResponse(response, text);
      if (canRetry && shouldRetry(error)) {
        const retryAfter = parseRetryAfter(response.headers.get("Retry-After"));
        if (retryAfter === undefined || retryAfter <= MAX_RETRY_AFTER_MS) {
          await sleep(retryAfter ?? backoffMs(attempt), options.signal);
          continue;
        }
      }
      throw error;
    }
  }

  /** Listagem paginada: cada página é uma chamada `request` com o cursor da anterior. */
  paginate<T>(operationId: OperationId, args: CallArgs = {}): PagePromise<T> {
    const query = (args.query ?? {}) as { cursor?: string };
    const { cursor, ...rest } = query;
    return new PagePromise<T>(
      (next) => this.request<CursorPageResponse<T>>(operationId, { ...args, query: { ...rest, cursor: next } }),
      cursor,
    );
  }

  private buildUrl(template: string, pathParams: Record<string, string | number> = {}, query?: object): string {
    const path = template.replace(/\{(\w+)\}/g, (_, name: string) => {
      const value = pathParams[name];
      if (value === undefined || value === "") {
        throw new TypeError(`Parâmetro de path ausente: ${name}`);
      }
      return encodeURIComponent(String(value));
    });

    const search = new URLSearchParams();
    for (const [key, raw] of Object.entries(query ?? {}) as [string, QueryValue][]) {
      if (raw === undefined || raw === null) continue;
      const values = Array.isArray(raw) ? raw : [raw];
      for (const value of values) {
        search.append(key, value instanceof Date ? value.toISOString() : String(value));
      }
    }
    const qs = search.toString();
    return `${this.baseUrl}${path}${qs ? `?${qs}` : ""}`;
  }

  private async fetchWithTimeout(
    url: string,
    init: RequestInit,
    timeoutMs: number,
    signal: AbortSignal | undefined,
  ): Promise<Response> {
    if (signal?.aborted) {
      throw new PingaError({ status: 0, type: SdkErrorType.Aborted, title: "Requisição abortada", cause: signal.reason });
    }
    const controller = new AbortController();
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs);
    const onAbort = () => controller.abort();
    signal?.addEventListener("abort", onAbort, { once: true });

    try {
      return await this.fetchImpl(url, { ...init, signal: controller.signal });
    } catch (error) {
      if (timedOut) {
        throw new PingaError({ status: 0, type: SdkErrorType.Timeout, title: `Sem resposta em ${timeoutMs} ms`, cause: error });
      }
      if (signal?.aborted) {
        throw new PingaError({ status: 0, type: SdkErrorType.Aborted, title: "Requisição abortada", cause: signal.reason });
      }
      throw new PingaError({
        status: 0,
        type: SdkErrorType.Connection,
        title: "Falha de conexão com a API",
        detail: error instanceof Error ? error.message : undefined,
        cause: error,
      });
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", onAbort);
    }
  }
}

function parseSuccess<T>(response: Response, text: string): T {
  if (response.status === 204 || text.length === 0) {
    return undefined as T;
  }
  const parsed = tryParseJson(text);
  if (parsed === undefined) {
    throw new PingaError({
      status: response.status,
      type: SdkErrorType.InvalidResponse,
      title: "Resposta da API não é JSON válido",
      headers: response.headers,
      body: text.slice(0, 500),
    });
  }
  return parsed as T;
}

function shouldRetry(error: PingaError): boolean {
  if (error.status === 429 || error.status >= 500) return true;
  // A primeira tentativa com esta chave ainda está em andamento no servidor: esperar e repetir
  // devolve a resposta dela, sem segundo efeito.
  return error.status === 409 && error.type === IDEMPOTENCY_IN_PROGRESS;
}

/** Backoff exponencial com jitter: metade fixa, metade aleatória. */
export function backoffMs(attempt: number): number {
  const ceiling = Math.min(MAX_DELAY_MS, BASE_DELAY_MS * 2 ** attempt);
  return ceiling / 2 + Math.random() * (ceiling / 2);
}

/** `Retry-After` em segundos ou como data HTTP. Devolve milissegundos. */
export function parseRetryAfter(value: string | null): number | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (/^\d+(\.\d+)?$/.test(trimmed)) {
    return Math.ceil(Number(trimmed) * 1000);
  }
  const date = Date.parse(trimmed);
  if (Number.isNaN(date)) return undefined;
  return Math.max(0, date - Date.now());
}

function sleep(ms: number, signal: AbortSignal | undefined): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new PingaError({ status: 0, type: SdkErrorType.Aborted, title: "Requisição abortada", cause: signal.reason }));
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(new PingaError({ status: 0, type: SdkErrorType.Aborted, title: "Requisição abortada", cause: signal?.reason }));
    };
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

function readEnv(name: string): string | undefined {
  // Workers sem `nodejs_compat` não têm `process`: a leitura não pode quebrar ali.
  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env;
  const value = env?.[name];
  return value ? value : undefined;
}
