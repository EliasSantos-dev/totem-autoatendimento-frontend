import { describe, expect, it } from "vitest";
import { layoutSection } from "./sections";
import type { Product } from "./types";

const p = (id: string, photo: boolean): Product => ({
  id,
  name: id,
  price: 10,
  desc: "",
  category: "X",
  image_url: photo ? `https://x/${id}.jpg` : undefined,
});

describe("layoutSection", () => {
  it("fotos em par vão pra grade; sem foto vira linha", () => {
    const r = layoutSection([p("a", true), p("b", false), p("c", true)]);
    expect(r.cards.map((x) => x.id)).toEqual(["a", "c"]);
    expect(r.wide).toBeNull();
    expect(r.rows.map((x) => x.id)).toEqual(["b"]);
  });
  it("número ímpar de fotos: a última vira card largo", () => {
    const r = layoutSection([p("a", true), p("b", true), p("c", true), p("d", false)]);
    expect(r.cards.map((x) => x.id)).toEqual(["a", "b"]);
    expect(r.wide?.id).toBe("c");
    expect(r.rows.map((x) => x.id)).toEqual(["d"]);
  });
  it("uma foto só vira card largo", () => {
    const r = layoutSection([p("a", true)]);
    expect(r.cards).toEqual([]);
    expect(r.wide?.id).toBe("a");
  });
});
