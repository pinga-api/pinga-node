import type { RequestOptions } from "../core.js";
import type { PagePromise } from "../pagination.js";
import type {
  CreateNotificationTypeParams,
  CreateNotificationTypeResponse,
  ListNotificationTypesParams,
  NotificationType,
  NotificationTypeListItem,
  TriggerNotificationParams,
  TriggerNotificationResponse,
  UpdateNotificationTypeParams,
  UpdateNotificationTypeResponse,
} from "../types.js";
import { Resource } from "./resource.js";

/** Tipos de notificação: um evento do seu produto (ex.: "Cliente resgatou brinde") ligado a um template. */
export class Notifications extends Resource {
  create(params: CreateNotificationTypeParams, options?: RequestOptions): Promise<CreateNotificationTypeResponse> {
    return this.http.request("createNotificationType", { body: params, options });
  }

  list(params: ListNotificationTypesParams = {}, options?: RequestOptions): PagePromise<NotificationTypeListItem> {
    return this.http.paginate("listNotificationTypes", { query: params, options });
  }

  get(slug: string, options?: RequestOptions): Promise<NotificationType> {
    return this.http.request("getNotificationType", { path: { slug }, options });
  }

  update(slug: string, params: UpdateNotificationTypeParams, options?: RequestOptions): Promise<UpdateNotificationTypeResponse> {
    return this.http.request("updateNotificationType", { path: { slug }, body: params, options });
  }

  delete(slug: string, options?: RequestOptions): Promise<void> {
    return this.http.request("deleteNotificationType", { path: { slug }, options });
  }

  /** Dispara o tipo de notificação para um destinatário. Responde 202 com o `delivery_id`. */
  trigger(slug: string, params: TriggerNotificationParams, options?: RequestOptions): Promise<TriggerNotificationResponse> {
    return this.http.request("triggerNotification", { path: { slug }, body: params, options });
  }
}
