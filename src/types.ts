// Apelidos legíveis sobre os tipos gerados do contrato (src/generated/openapi.ts).
import type { components, operations } from "./generated/openapi.js";

type Schemas = components["schemas"];
type Query<K extends keyof operations> = NonNullable<operations[K]["parameters"]["query"]>;

// Problem Details
export type ProblemDetails = Schemas["ProblemDetails"];

// Envio
export type SendEmailParams = Schemas["SendEmailRequest"];
export type SendEmailResponse = Schemas["SendEmailResponse"];

/**
 * Veredito da validação de endereço. União aberta: um valor novo da API chega como `string`, sem
 * quebrar o cliente.
 */
export type EmailValidationResult = "deliverable" | "undeliverable" | "unknown" | (string & {});
/** Motivo de um endereço recusável. União aberta, como `EmailValidationResult`. */
export type EmailValidationReason = "invalid_syntax" | "likely_typo" | "undeliverable_domain" | (string & {});
/** Resposta de `emails.validate`. */
export type EmailValidation = Omit<Schemas["ValidateEmailResponse"], "result" | "reason"> & {
  result: EmailValidationResult;
  reason?: EmailValidationReason | null;
};

// Tipos de notificação
export type CreateNotificationTypeParams = Schemas["CreateNotificationTypeRequest"];
export type CreateNotificationTypeResponse = Schemas["CreateNotificationTypeResponse"];
export type UpdateNotificationTypeParams = Schemas["UpdateNotificationTypeRequest"];
export type UpdateNotificationTypeResponse = Schemas["UpdateNotificationTypeResponse"];
export type NotificationType = Schemas["GetNotificationTypeBySlugResponse"];
export type NotificationTypeListItem = Schemas["NotificationTypeListItem"];
export interface ListNotificationTypesParams {
  cursor?: string | undefined;
  limit?: number | undefined;
}
export type TriggerNotificationParams = Schemas["TriggerNotificationRequest"];
export type TriggerNotificationResponse = Schemas["TriggerNotificationResponse"];

// Templates
export type CreateTemplateParams = Schemas["CreateTemplateRequest"];
export type UpdateTemplateParams = Schemas["UpdateTemplateRequest"];
export type Template = Schemas["TemplateResponse"];
export type TemplateListItem = Schemas["TemplateListItem"];
export type TemplateVersion = Schemas["TemplateVersionResponse"];
export type ListTemplatesParams = Query<"listTemplates">;
export type GetTemplateParams = Query<"getTemplate">;
export type ListTemplateVersionsParams = Query<"listTemplateVersions">;
export type DeleteTemplateParams = Schemas["DeleteTemplateRequest"];
export type PublishTemplateParams = Schemas["PublishTemplateRequest"];
export type ArchiveTemplateParams = Schemas["ArchiveTemplateRequest"];
export type TemplateDeletionPreflight = Schemas["DeletionPreflightResponse"];
export type PreviewTemplateParams = Schemas["PreviewTemplateRequest"];
export type PreviewTemplateResponse = Schemas["PreviewTemplateResponse"];
export type DiffTemplateVersionParams = Query<"diffTemplateVersion">;
export type DiffTemplateVersionResponse = Schemas["DiffTemplateVersionResponse"];
export type RestoreTemplateVersionParams = Schemas["RestoreTemplateVersionRequest"];
export type RestoreTemplateVersionResponse = Schemas["RestoreTemplateVersionResponse"];
export type ExportTemplateParams = Query<"exportTemplate">;
export type TemplateExport = Schemas["TemplateExportEnvelope"];
export type ImportTemplateParams = Schemas["ImportTemplateRequest"];
export type ImportTemplateResponse = Schemas["ImportTemplateResponse"];

// Entregas
export type Delivery = Schemas["DeliveryDetailResponse"];
export type DeliveryListItem = Schemas["DeliveryListItem"];
export interface ListDeliveriesParams {
  status?: string | undefined;
  mode?: string | undefined;
  channel?: string | undefined;
  template_id?: string | undefined;
  notification_type_slug?: string | undefined;
  recipient_email?: string | undefined;
  recipient_email_contains?: string | undefined;
  q?: string | undefined;
  created_after?: string | Date | undefined;
  created_before?: string | Date | undefined;
  cursor?: string | undefined;
  limit?: number | undefined;
}
export type ResendDeliveryParams = Schemas["ResendDeliveryRequest"];
export type ResendDeliveryResponse = Schemas["ResendDeliveryResponse"];
export type ListDeliveryWebhookAttemptsParams = Query<"listDeliveryWebhookAttempts">;

// Webhooks
export type CreateWebhookParams = Schemas["CreateCustomerWebhookRequest"];
/** Resposta da criação e da rotação: a única vez em que o `secret` vem em texto puro. */
export type WebhookWithSecret = Schemas["CreateCustomerWebhookResponse"];
export type UpdateWebhookParams = Schemas["UpdateCustomerWebhookRequest"];
export type Webhook = Schemas["CustomerWebhookResponse"];
export type WebhookDetail = Schemas["GetCustomerWebhookResponse"];
export type ListWebhooksParams = Query<"listWebhooks">;
export type TestWebhookResponse = Schemas["TestWebhookResponse"];
export type WebhookAttempt = Schemas["WebhookAttemptResponse"];
export type ListWebhookAttemptsParams = Query<"listWebhookAttempts">;
export type ReplayFailedWebhookAttemptsParams = Query<"replayFailedWebhookAttempts">;
export type ReplayFailedWebhookAttemptsResponse = Schemas["ReplayFailedResponse"];

// Supressões
export type CreateSuppressionParams = Schemas["CreateSuppressionRequest"];
export type Suppression = Schemas["SuppressionResponse"];
export type ListSuppressionsParams = Query<"listSuppressions">;
