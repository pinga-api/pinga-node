import type { RequestOptions } from "../core.js";
import type { SendEmailParams, SendEmailResponse } from "../types.js";
import { Resource } from "./resource.js";

export interface SendEmailOptions extends RequestOptions {
  /** Envio de teste: renderiza o rascunho do template em vez da versão publicada. */
  test?: boolean | undefined;
}

export class Emails extends Resource {
  /**
   * Enfileira um envio: HTML direto (`html`/`text` + `subject`) ou por template (`template` +
   * `variables`). Responde 202 com o `delivery_id`; acompanhe a entrega por `deliveries.get`.
   */
  send(params: SendEmailParams, options: SendEmailOptions = {}): Promise<SendEmailResponse> {
    const { test, ...requestOptions } = options;
    return this.http.request("sendEmail", { body: params, query: { test }, options: requestOptions });
  }
}
