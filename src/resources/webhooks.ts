import type { RequestOptions } from "../core.js";
import type { PagePromise } from "../pagination.js";
import type {
  CreateWebhookParams,
  ListWebhookAttemptsParams,
  ListWebhooksParams,
  ReplayFailedWebhookAttemptsParams,
  ReplayFailedWebhookAttemptsResponse,
  TestWebhookResponse,
  UpdateWebhookParams,
  Webhook,
  WebhookAttempt,
  WebhookDetail,
  WebhookWithSecret,
} from "../types.js";
import { constructWebhookEvent, verifyWebhookSignature, type VerifyWebhookOptions, type WebhookEvent, type WebhookEventData } from "../webhooks.js";
import { Resource } from "./resource.js";

/** Webhooks de saída: a Pinga chama o seu endpoint a cada evento de entrega. */
export class Webhooks extends Resource {
  /** Cria o webhook. O `secret` vem em texto puro só nesta resposta: guarde-o. */
  create(params: CreateWebhookParams, options?: RequestOptions): Promise<WebhookWithSecret> {
    return this.http.request("createWebhook", { body: params, options });
  }

  list(params: ListWebhooksParams = {}, options?: RequestOptions): PagePromise<Webhook> {
    return this.http.paginate("listWebhooks", { query: params, options });
  }

  get(id: string, options?: RequestOptions): Promise<WebhookDetail> {
    return this.http.request("getWebhook", { path: { id }, options });
  }

  update(id: string, params: UpdateWebhookParams, options?: RequestOptions): Promise<Webhook> {
    return this.http.request("updateWebhook", { path: { id }, body: params, options });
  }

  delete(id: string, options?: RequestOptions): Promise<void> {
    return this.http.request("deleteWebhook", { path: { id }, options });
  }

  /**
   * Gera um segredo novo, que passa a valer na próxima entrega, sem janela de graça. Aceite os dois
   * segredos por alguns minutos (`verifySignature({ secret: [novo, antigo] })`).
   */
  rotateSecret(id: string, options?: RequestOptions): Promise<WebhookWithSecret> {
    return this.http.request("rotateWebhookSecret", { path: { id }, options });
  }

  /** Dispara um evento `test`, assinado como os reais. */
  test(id: string, options?: RequestOptions): Promise<TestWebhookResponse> {
    return this.http.request("testWebhook", { path: { id }, options });
  }

  listAttempts(id: string, params: ListWebhookAttemptsParams = {}, options?: RequestOptions): PagePromise<WebhookAttempt> {
    return this.http.paginate("listWebhookAttempts", { path: { id }, query: params, options });
  }

  /** Reativa um webhook desativado por falhas seguidas. */
  reactivate(id: string, options?: RequestOptions): Promise<Webhook> {
    return this.http.request("reactivateWebhook", { path: { id }, options });
  }

  /** Reenfileira as tentativas que esgotaram as retentativas. */
  replayFailed(id: string, params: ReplayFailedWebhookAttemptsParams = {}, options?: RequestOptions): Promise<ReplayFailedWebhookAttemptsResponse> {
    return this.http.request("replayFailedWebhookAttempts", { path: { id }, query: params, options });
  }

  /** Atalho para `verifyWebhookSignature`. Não faz chamada à API. */
  verifySignature(options: VerifyWebhookOptions): Promise<boolean> {
    return verifyWebhookSignature(options);
  }

  /** Atalho para `constructWebhookEvent`. Não faz chamada à API. */
  constructEvent<TData = WebhookEventData>(options: VerifyWebhookOptions): Promise<WebhookEvent<TData>> {
    return constructWebhookEvent<TData>(options);
  }
}
