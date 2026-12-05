import type { RequestOptions } from "../core.js";
import type { PagePromise } from "../pagination.js";
import type {
  ArchiveTemplateParams,
  CreateTemplateParams,
  DeleteTemplateParams,
  DiffTemplateVersionParams,
  DiffTemplateVersionResponse,
  ExportTemplateParams,
  GetTemplateParams,
  ImportTemplateParams,
  ImportTemplateResponse,
  ListTemplatesParams,
  ListTemplateVersionsParams,
  PreviewTemplateParams,
  PreviewTemplateResponse,
  PublishTemplateParams,
  RestoreTemplateVersionParams,
  RestoreTemplateVersionResponse,
  Template,
  TemplateDeletionPreflight,
  TemplateExport,
  TemplateListItem,
  TemplateVersion,
  UpdateTemplateParams,
} from "../types.js";
import { Resource } from "./resource.js";

export interface DeleteTemplateOptions extends RequestOptions {
  /** Apaga mesmo sem arquivar antes. Não dispensa os demais bloqueios (ver `deletionPreflight`). */
  force?: boolean | undefined;
}

export interface PreviewTemplateOptions extends RequestOptions {
  /** Versão publicada a renderizar. Padrão: a ativa. */
  version?: number | undefined;
  /** Renderiza o rascunho em vez de uma versão publicada. */
  use_draft?: boolean | undefined;
}

export interface ImportTemplateOptions extends RequestOptions {
  /** Importa sob outro slug. */
  slug?: string | undefined;
  /** Importa sob outro nome. */
  name?: string | undefined;
}

/**
 * Templates. Criar já publica a versão 1; `update` grava um rascunho e `publish` o promove à
 * próxima versão. Versões publicadas são imutáveis.
 */
export class Templates extends Resource {
  create(params: CreateTemplateParams, options?: RequestOptions): Promise<Template> {
    return this.http.request("createTemplate", { body: params, options });
  }

  list(params: ListTemplatesParams = {}, options?: RequestOptions): PagePromise<TemplateListItem> {
    return this.http.paginate("listTemplates", { query: params, options });
  }

  get(id: string, params: GetTemplateParams = {}, options?: RequestOptions): Promise<Template> {
    return this.http.request("getTemplate", { path: { id }, query: params, options });
  }

  getBySlug(slug: string, params: GetTemplateParams = {}, options?: RequestOptions): Promise<Template> {
    return this.http.request("getTemplateBySlug", { path: { slug }, query: params, options });
  }

  /** Grava um rascunho. Para valer nos envios, publique com `publish`. */
  update(id: string, params: UpdateTemplateParams, options?: RequestOptions): Promise<Template> {
    return this.http.request("updateTemplate", { path: { id }, body: params, options });
  }

  delete(id: string, params?: DeleteTemplateParams, options: DeleteTemplateOptions = {}): Promise<void> {
    const { force, ...requestOptions } = options;
    return this.http.request("deleteTemplate", { path: { id }, query: { force }, body: params, options: requestOptions });
  }

  /** O que impede a exclusão agora, antes de tentar. */
  deletionPreflight(id: string, options?: RequestOptions): Promise<TemplateDeletionPreflight> {
    return this.http.request("getTemplateDeletionPreflight", { path: { id }, options });
  }

  listVersions(id: string, params: ListTemplateVersionsParams = {}, options?: RequestOptions): PagePromise<TemplateVersion> {
    return this.http.paginate("listTemplateVersions", { path: { id }, query: params, options });
  }

  /** Promove o rascunho à próxima versão publicada. */
  publish(id: string, params?: PublishTemplateParams, options?: RequestOptions): Promise<Template> {
    return this.http.request("publishTemplate", { path: { id }, body: params, options });
  }

  discardDraft(id: string, options?: RequestOptions): Promise<void> {
    return this.http.request("discardTemplateDraft", { path: { id }, options });
  }

  archive(id: string, params?: ArchiveTemplateParams, options?: RequestOptions): Promise<Template> {
    return this.http.request("archiveTemplate", { path: { id }, body: params, options });
  }

  unarchive(id: string, options?: RequestOptions): Promise<Template> {
    return this.http.request("unarchiveTemplate", { path: { id }, options });
  }

  preview(id: string, params: PreviewTemplateParams = {}, options: PreviewTemplateOptions = {}): Promise<PreviewTemplateResponse> {
    const { version, use_draft, ...requestOptions } = options;
    return this.http.request("previewTemplate", { path: { id }, query: { version, use_draft }, body: params, options: requestOptions });
  }

  diffVersion(id: string, version: number, params: DiffTemplateVersionParams = {}, options?: RequestOptions): Promise<DiffTemplateVersionResponse> {
    return this.http.request("diffTemplateVersion", { path: { id, n: version }, query: params, options });
  }

  /** Publica uma cópia de uma versão antiga como a próxima versão. */
  restoreVersion(id: string, version: number, params?: RestoreTemplateVersionParams, options?: RequestOptions): Promise<RestoreTemplateVersionResponse> {
    return this.http.request("restoreTemplateVersion", { path: { id, n: version }, body: params, options });
  }

  /** Exporta a versão ativa num envelope que `import` aceita de volta. */
  export(id: string, params: ExportTemplateParams = {}, options?: RequestOptions): Promise<TemplateExport> {
    return this.http.request("exportTemplate", { path: { id }, query: params, options });
  }

  exportVersion(id: string, version: number, params: ExportTemplateParams = {}, options?: RequestOptions): Promise<TemplateExport> {
    return this.http.request("exportTemplateVersion", { path: { id, n: version }, query: params, options });
  }

  import(envelope: ImportTemplateParams, options: ImportTemplateOptions = {}): Promise<ImportTemplateResponse> {
    const { slug, name, ...requestOptions } = options;
    return this.http.request("importTemplate", { query: { slug, name }, body: envelope, options: requestOptions });
  }
}
