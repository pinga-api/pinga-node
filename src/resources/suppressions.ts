import type { RequestOptions } from "../core.js";
import type { PagePromise } from "../pagination.js";
import type { CreateSuppressionParams, ListSuppressionsParams, Suppression } from "../types.js";
import { Resource } from "./resource.js";

/** Supressões: endereços que não recebem mais nada (bounce, reclamação ou bloqueio manual). */
export class Suppressions extends Resource {
  /** Suprime um endereço. Responde 200 se ele já estava suprimido. */
  create(params: CreateSuppressionParams, options?: RequestOptions): Promise<Suppression> {
    return this.http.request("createSuppression", { body: params, options });
  }

  list(params: ListSuppressionsParams = {}, options?: RequestOptions): PagePromise<Suppression> {
    return this.http.paginate("listSuppressions", { query: params, options });
  }

  delete(email: string, options?: RequestOptions): Promise<void> {
    return this.http.request("deleteSuppression", { path: { email }, options });
  }
}
