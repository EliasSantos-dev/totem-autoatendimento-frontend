import { describe, expect, it } from "vitest";
import { badgeFor, pickFeatured, pickSuggestions, pickUpgrade } from "./merchandising";
import type { Addon, Group, Product } from "./types";

const prod = (id: string, category: string, photo = true, price = 10): Product => ({
  id,
  name: `P${id}`,
  price,
  desc: "",
  category,
  image_url: photo ? "https://x/p.jpg" : undefined,
});
const opt = (id: string, name: string, group: string, min = 0, max = 10): Addon => ({
  id: `9.${id}`,
  name,
  price: 5,
  group,
  min,
  max,
});

describe("badgeFor", () => {
  it("devolve o selo configurado ou null", () => {
    expect(badgeFor("1", { "1": "NOVO" })).toBe("NOVO");
    expect(badgeFor("2", { "1": "NOVO" })).toBeNull();
  });
});

describe("pickFeatured", () => {
  it("selo primeiro, depois burgers/combos; só com foto e preço", () => {
    const list = [
      prod("1", "Bebidas"),
      prod("2", "Burgers Premium"),
      prod("3", "Combos"),
      prod("4", "Promo do dia", false),
      prod("5", "Sobremesas", true, 0),
    ];
    expect(pickFeatured(list, { "3": "MAIS PEDIDO" }).map((p) => p.id)).toEqual(["3", "2", "1"]);
  });
  it("respeita o limite", () => {
    expect(pickFeatured([prod("1", "A"), prod("2", "A"), prod("3", "A")], {}, 2)).toHaveLength(2);
  });
});

describe("pickUpgrade", () => {
  const groups: Group[] = [
    { name: "Maionese", min: 1, max: 1, options: [opt("1", "Sim", "Maionese", 1, 1)] },
    {
      name: "Transformar",
      min: 0,
      max: 10,
      options: [opt("2", "Bacon", "Transformar"), opt("3", "Super Sonic Mode", "Transformar")],
    },
  ];
  it("segue a prioridade da config (sem diferenciar maiúsculas)", () => {
    expect(pickUpgrade(groups, ["super sonic mode", "Bacon"])?.option.id).toBe("9.3");
  });
  it("devolve o grupo junto", () => {
    expect(pickUpgrade(groups, ["Bacon"])?.group.name).toBe("Transformar");
  });
  it("null quando nada casa", () => {
    expect(pickUpgrade(groups, ["Ovo"])).toBeNull();
  });
});

describe("pickSuggestions", () => {
  const list = [prod("10", "Batatas"), prod("11", "Bebidas"), prod("12", "Bebidas")];
  it("na ordem da config, sem excluídos e sem ids inexistentes", () => {
    expect(pickSuggestions(list, ["99", "12", "10", "11"], ["10"], 5).map((p) => p.id)).toEqual(["12", "11"]);
  });
  it("respeita o limite", () => {
    expect(pickSuggestions(list, ["10", "11", "12"], [], 2)).toHaveLength(2);
  });
});
