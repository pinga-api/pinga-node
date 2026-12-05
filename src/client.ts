import { HttpClient, type PingaOptions } from "./core.js";
import { Deliveries } from "./resources/deliveries.js";
import { Emails } from "./resources/emails.js";
import { Notifications } from "./resources/notifications.js";
import { Suppressions } from "./resources/suppressions.js";
import { Templates } from "./resources/templates.js";
import { Webhooks } from "./resources/webhooks.js";

/**
 * Cliente da API da Pinga.
 *
 * ```ts
 * import { Pinga } from "@pinga/sdk";
 *
 * const pinga = new Pinga(); // lê PINGA_API_KEY
 * await pinga.emails.send({ ... });
 * for await (const delivery of pinga.deliveries.list({ status: "bounced" })) { ... }
 * ```
 */
export class Pinga {
  readonly emails: Emails;
  readonly notifications: Notifications;
  readonly templates: Templates;
  readonly deliveries: Deliveries;
  readonly webhooks: Webhooks;
  readonly suppressions: Suppressions;

  constructor(options: PingaOptions = {}) {
    const http = new HttpClient(options);
    this.emails = new Emails(http);
    this.notifications = new Notifications(http);
    this.templates = new Templates(http);
    this.deliveries = new Deliveries(http);
    this.webhooks = new Webhooks(http);
    this.suppressions = new Suppressions(http);
  }
}
