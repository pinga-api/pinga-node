import { describe, expect, it } from "vitest";
import { Page } from "../src/index.js";
import { client, json, mockFetch } from "./helpers.js";

const item = (id: string) => ({ id, status: "delivered" });

describe("paginação", () => {
  it("await devolve a primeira página", async () => {
    const { fetch, calls } = mockFetch(json(200, { data: [item("a")], has_more: true, next_cursor: "c1" }));
    const page = await client(fetch).deliveries.list({ limit: 1, status: "delivered" });

    expect(page).toBeInstanceOf(Page);
    expect(page.data).toEqual([item("a")]);
    expect(page.hasNextPage()).toBe(true);
    expect(calls).toHaveLength(1);
    expect(calls[0]!.url.pathname).toBe("/v1/deliveries");
    expect(Object.fromEntries(calls[0]!.url.searchParams)).toEqual({ limit: "1", status: "delivered" });
  });

  it("for await percorre todas as páginas seguindo next_cursor", async () => {
    const { fetch, calls } = mockFetch(
      json(200, { data: [item("a"), item("b")], has_more: true, next_cursor: "c1" }),
      json(200, { data: [item("c")], has_more: true, next_cursor: "c2" }),
      json(200, { data: [item("d")], has_more: false, next_cursor: null }),
    );
    const ids: string[] = [];
    for await (const delivery of client(fetch).deliveries.list({ limit: 2 })) {
      ids.push(delivery.id);
    }

    expect(ids).toEqual(["a", "b", "c", "d"]);
    expect(calls.map((c) => c.url.searchParams.get("cursor"))).toEqual([null, "c1", "c2"]);
    // Os demais filtros acompanham todas as páginas.
    expect(calls.every((c) => c.url.searchParams.get("limit") === "2")).toBe(true);
  });

  it("para quando has_more vem true sem cursor, em vez de repetir a página", async () => {
    const { fetch, calls } = mockFetch(json(200, { data: [item("a")], has_more: true, next_cursor: null }));
    const ids: string[] = [];
    for await (const d of client(fetch).deliveries.list()) ids.push(d.id);
    expect(ids).toEqual(["a"]);
    expect(calls).toHaveLength(1);
  });

  it("parar a iteração no meio não busca as páginas restantes", async () => {
    const { fetch, calls } = mockFetch(
      json(200, { data: [item("a"), item("b")], has_more: true, next_cursor: "c1" }),
      json(200, { data: [item("c")], has_more: false }),
    );
    for await (const d of client(fetch).deliveries.list()) {
      if (d.id === "a") break;
    }
    expect(calls).toHaveLength(1);
  });

  it("nextPage busca a página seguinte e começa do cursor informado", async () => {
    const { fetch, calls } = mockFetch(
      json(200, { data: [item("b")], has_more: true, next_cursor: "c2" }),
      json(200, { data: [item("c")], has_more: false }),
    );
    const first = await client(fetch).suppressions.list({ cursor: "c1" });
    const second = await first.nextPage();

    expect(second.data).toEqual([item("c")]);
    expect(second.hasNextPage()).toBe(false);
    expect(calls.map((c) => c.url.searchParams.get("cursor"))).toEqual(["c1", "c2"]);
    await expect(second.nextPage()).rejects.toThrow(/próxima página/);
  });

  it("o mesmo PagePromise não repete a primeira requisição", async () => {
    const { fetch, calls } = mockFetch(json(200, { data: [item("a")], has_more: false }));
    const pending = client(fetch).templates.list();
    await pending;
    await pending;
    expect(calls).toHaveLength(1);
  });
});
