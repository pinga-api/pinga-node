import type { RequestOptions } from "../core.js";
import type { PagePromise } from "../pagination.js";
import type {
  Delivery,
  DeliveryListItem,
  ListDeliveriesParams,
  ListDeliveryWebhookAttemptsParams,
  ResendDeliveryParams,
  ResendDeliveryResponse,
  WebhookAttempt,
} from "../types.js";
import { Resource } from "./resource.js";

/** Entregas: cada envio aceito, com status e linha do tempo de eventos. */
export class Deliveries extends Resource {
  list(params: ListDeliveriesParams = {}, options?: RequestOptions): PagePromise<DeliveryListItem> {
    return this.http.paginate("listDeliveries", { query: params, options });
  }

  get(id: string, options?: RequestOptions): Promise<Delivery> {
    return this.http.request("getDelivery", { path: { id }, options });
  }

  /** Reenvia a entrega como uma nova, opcionalmente para outro destinatário. */
  resend(id: string, params?: ResendDeliveryParams, options?: RequestOptions): Promise<ResendDeliveryResponse> {
    return this.http.request("resendDelivery", { path: { id }, body: params, options });
  }

  listWebhookAttempts(id: string, params: ListDeliveryWebhookAttemptsParams = {}, options?: RequestOptions): PagePromise<WebhookAttempt> {
    return this.http.paginate("listDeliveryWebhookAttempts", { path: { id }, query: params, options });
  }
}
