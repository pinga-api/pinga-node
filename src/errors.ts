import type { components } from "./generated/openapi.js";

type ProblemDetails = components["schemas"]["ProblemDetails"];

/** Um item de `variable_errors`: variável de template ausente ou inválida no envio. */
export type VariableError = NonNullable<ProblemDetails["variable_errors"]>[number];

/**
 * `errors` do Problem Details. Na validação (422) é um mapa campo → mensagens; na renderização de
 * template, uma lista com etapa, linha e coluna.
 */
export type ProblemErrors = NonNullable<ProblemDetails["errors"]>;

/**
 * `type` dos erros que nascem no próprio SDK, sem resposta HTTP (`status` é `0`). Os erros que a
 * API devolve trazem o `type` do Problem Details, uma URI como
 * `https://pinga.api.br/errors/validation`.
 */
export const SdkErrorType = {
  /** Falha de rede: DNS, conexão recusada, TLS. */
  Connection: "connection_error",
  /** A requisição passou de `timeoutMs`. */
  Timeout: "timeout",
  /** O `AbortSignal` passado na chamada foi abortado. */
  Aborted: "aborted",
  /** Resposta 2xx com corpo que não é JSON válido. */
  InvalidResponse: "invalid_response",
} as const;

export interface PingaErrorInit {
  status: number;
  type: string;
  title?: string | undefined;
  detail?: string | undefined;
  instance?: string | undefined;
  traceId?: string | undefined;
  code?: string | undefined;
  errors?: ProblemErrors | undefined;
  variableErrors?: VariableError[] | undefined;
  headers?: Headers | undefined;
  body?: unknown;
  cause?: unknown;
}

/**
 * Erro de toda chamada do SDK. Para lógica de programa, use `type`: é a URI estável do Problem
 * Details (RFC 9457) e não muda entre versões. `title` e `detail` são texto para humanos.
 */
export class PingaError extends Error {
  /** Status HTTP. `0` quando o erro nasceu no SDK, sem resposta (ver `SdkErrorType`). */
  readonly status: number;
  /** URI estável do tipo do erro, ou um valor de `SdkErrorType`. */
  readonly type: string;
  readonly title: string | undefined;
  readonly detail: string | undefined;
  readonly instance: string | undefined;
  /** Identificador do trace da requisição. Mande junto ao pedir suporte. */
  readonly traceId: string | undefined;
  /** Código legível por máquina presente em alguns erros (`error`), ex.: `template_variables_missing`. */
  readonly code: string | undefined;
  readonly errors: ProblemErrors | undefined;
  readonly variableErrors: VariableError[] | undefined;
  readonly headers: Headers | undefined;
  /** Corpo da resposta já interpretado, quando houver. */
  readonly body: unknown;

  constructor(init: PingaErrorInit) {
    super(buildMessage(init), init.cause === undefined ? undefined : { cause: init.cause });
    this.name = "PingaError";
    this.status = init.status;
    this.type = init.type;
    this.title = init.title;
    this.detail = init.detail;
    this.instance = init.instance;
    this.traceId = init.traceId;
    this.code = init.code;
    this.errors = init.errors;
    this.variableErrors = init.variableErrors;
    this.headers = init.headers;
    this.body = init.body;
  }

  /** Monta o erro a partir de uma resposta HTTP não-2xx e do corpo já lido. */
  static fromResponse(response: Response, bodyText: string): PingaError {
    const parsed = tryParseJson(bodyText);
    const problem = isRecord(parsed) ? parsed : undefined;

    return new PingaError({
      status: response.status,
      type: stringOrUndefined(problem?.["type"]) ?? "about:blank",
      title: stringOrUndefined(problem?.["title"]) ?? (response.statusText || undefined),
      detail: stringOrUndefined(problem?.["detail"]) ?? (problem === undefined && bodyText ? bodyText.slice(0, 500) : undefined),
      instance: stringOrUndefined(problem?.["instance"]),
      traceId: stringOrUndefined(problem?.["trace_id"]),
      code: stringOrUndefined(problem?.["error"]),
      errors: (problem?.["errors"] ?? undefined) as ProblemErrors | undefined,
      variableErrors: Array.isArray(problem?.["variable_errors"]) ? (problem["variable_errors"] as VariableError[]) : undefined,
      headers: response.headers,
      body: parsed ?? (bodyText || undefined),
    });
  }
}

function buildMessage(init: PingaErrorInit): string {
  const head = init.status > 0 ? `${init.status} ${init.title ?? init.type}` : (init.title ?? init.type);
  return init.detail ? `${head}: ${init.detail}` : head;
}

export function tryParseJson(text: string): unknown {
  if (!text) return undefined;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return undefined;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function stringOrUndefined(value: unknown): string | undefined {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}
