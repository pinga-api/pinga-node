/** Formato de toda listagem da API: paginação por cursor opaco. */
export interface CursorPageResponse<T> {
  data: T[];
  has_more: boolean;
  next_cursor?: string | null;
}

type FetchPage<T> = (cursor: string | undefined) => Promise<CursorPageResponse<T>>;

/** Uma página de resultados, com acesso à próxima. */
export class Page<T> implements CursorPageResponse<T> {
  readonly data: T[];
  readonly has_more: boolean;
  readonly next_cursor: string | null;
  readonly #fetchPage: FetchPage<T>;

  constructor(response: CursorPageResponse<T>, fetchPage: FetchPage<T>) {
    this.data = response.data;
    this.has_more = response.has_more;
    this.next_cursor = response.next_cursor ?? null;
    this.#fetchPage = fetchPage;
  }

  /** Há próxima página. Exige `has_more` e um cursor: sem cursor, a iteração para em vez de repetir a página. */
  hasNextPage(): boolean {
    return this.has_more && typeof this.next_cursor === "string" && this.next_cursor.length > 0;
  }

  async nextPage(): Promise<Page<T>> {
    if (!this.hasNextPage()) {
      throw new Error("Não há próxima página: confira hasNextPage() antes.");
    }
    return new Page(await this.#fetchPage(this.next_cursor as string), this.#fetchPage);
  }

  /** Percorre os itens desta página e das seguintes. */
  async *[Symbol.asyncIterator](): AsyncIterator<T> {
    let page: Page<T> = this;
    for (;;) {
      yield* page.data;
      if (!page.hasNextPage()) return;
      page = await page.nextPage();
    }
  }
}

/**
 * Resultado de um `list(...)`. Com `await`, devolve a primeira página; com `for await`, percorre
 * todos os itens, buscando as páginas seguintes sob demanda.
 *
 * ```ts
 * const page = await pinga.deliveries.list({ limit: 50 });
 * for await (const delivery of pinga.deliveries.list({ status: "bounced" })) { ... }
 * ```
 */
export class PagePromise<T> implements PromiseLike<Page<T>>, AsyncIterable<T> {
  readonly #first: () => Promise<Page<T>>;
  #promise: Promise<Page<T>> | undefined;

  constructor(fetchPage: FetchPage<T>, firstCursor: string | undefined) {
    this.#first = async () => new Page(await fetchPage(firstCursor), fetchPage);
  }

  #load(): Promise<Page<T>> {
    this.#promise ??= this.#first();
    return this.#promise;
  }

  then<R1 = Page<T>, R2 = never>(
    onfulfilled?: ((value: Page<T>) => R1 | PromiseLike<R1>) | null,
    onrejected?: ((reason: unknown) => R2 | PromiseLike<R2>) | null,
  ): Promise<R1 | R2> {
    return this.#load().then(onfulfilled, onrejected);
  }

  catch<R = never>(onrejected?: ((reason: unknown) => R | PromiseLike<R>) | null): Promise<Page<T> | R> {
    return this.#load().catch(onrejected);
  }

  async *[Symbol.asyncIterator](): AsyncIterator<T> {
    yield* await this.#load();
  }
}
