import { HttpClient, type PingaOptions } from "./core.js";
import { Emails } from "./resources/emails.js";

/**
 * Cliente da API da Pinga.
 *
 * ```ts
 * import { Pinga } from "@pinga/sdk";
 *
 * const pinga = new Pinga(); // lê PINGA_API_KEY
 * await pinga.emails.send({ ... });
 * ```
 */
export class Pinga {
  readonly emails: Emails;

  constructor(options: PingaOptions = {}) {
    const http = new HttpClient(options);
    this.emails = new Emails(http);
  }
}
