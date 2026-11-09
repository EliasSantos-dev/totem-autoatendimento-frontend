import { describe, expect, it } from "vitest";
import type { Addon, Product } from "@/lib/catalog/types";
import {
  addonSummary,
  cartCount,
  cartReducer,
  cartTotal,
  lineTotal,
  parseStoredCart,
  toCheckoutItems,
  type CartItem,
} from "./cart";

const fase2: Product = { id: "100", name: "Fase 2", price: 24.99, desc: "", category: "Smash", image_url: "https://x/f.jpg" };
const bacon: Addon = { id: "100.3", name: "Bacon", price: 6, group: "Transformar", min: 0, max: 10 };
const maio: Addon = { id: "100.1", name: "Sim, vou querer!", price: 0, group: "Maionese Caseira", min: 1, max: 1 };

const add = (state: CartItem[], quantity: number, sel: Addon[]) =>
  cartReducer(state, {
    type: "add",
    product: fase2,
    quantity,
    selected: sel.map((addon) => ({ addon, quantity: 1 })),
  });

describe("cartReducer", () => {
  it("add cria item com id derivado de produto + adicionais", () => {
    const s = add([], 1, [bacon, maio]);
    expect(s).toHaveLength(1);
    expect(s[0].cartItemId).toBe("100-100.1:1|100.3:1");
    expect(s[0].image_url).toBe("https://x/f.jpg");
    expect(s[0].addons.map((a) => a.group)).toEqual(["Transformar", "Maionese Caseira"]);
  });
  it("mesmo produto + mesmos adicionais soma quantidade", () => {
    const s = add(add([], 1, [bacon]), 2, [bacon]);
    expect(s).toHaveLength(1);
    expect(s[0].qtd).toBe(3);
  });
  it("adicionais diferentes viram linhas diferentes", () => {
    expect(add(add([], 1, [bacon]), 1, [])).toHaveLength(2);
  });
  it("setQty nunca fica abaixo de 1", () => {
    const s = add([], 2, []);
    expect(cartReducer(s, { type: "setQty", cartItemId: s[0].cartItemId, qtd: 0 })[0].qtd).toBe(1);
  });
  it("remove, clear e hydrate", () => {
    const s = add([], 1, []);
    expect(cartReducer(s, { type: "remove", cartItemId: s[0].cartItemId })).toEqual([]);
    expect(cartReducer(s, { type: "clear" })).toEqual([]);
    expect(cartReducer([], { type: "hydrate", items: s })).toEqual(s);
  });
});

describe("totais", () => {
  it("linha = (preço + adicionais) × qtd; total e contagem", () => {
    const s = add(add([], 2, [bacon]), 1, []);
    expect(lineTotal(s[0])).toBeCloseTo(61.98, 2);
    expect(cartTotal(s)).toBeCloseTo(86.97, 2);
    expect(cartCount(s)).toBe(3);
  });
});

describe("addonSummary", () => {
  it("grátis mostra 'Grupo: opção'; pago mostra '+ opção' (×n)", () => {
    expect(
      addonSummary([
        { id: "100.1", name: "Sim, vou querer!", price: 0, quantity: 1, group: "Maionese Caseira" },
        { id: "100.3", name: "Bacon", price: 6, quantity: 2, group: "Transformar" },
      ]),
    ).toBe("Maionese Caseira: Sim, vou querer!  ·  + Bacon ×2");
  });
  it("grátis sem grupo mostra só o nome", () => {
    expect(addonSummary([{ id: "1", name: "Sem cebola", price: 0, quantity: 1, group: "" }])).toBe("Sem cebola");
  });
});

describe("toCheckoutItems", () => {
  it("mantém o contrato do POST /orders/checkout", () => {
    expect(toCheckoutItems(add([], 1, [bacon]))).toEqual([
      {
        saiposId: "100",
        name: "Fase 2",
        quantity: 1,
        price: 24.99,
        choice_items: [{ integration_code: "100.3", desc_item: "Bacon", quantity: 1, unit_price: 6 }],
      },
    ]);
  });
});

describe("parseStoredCart", () => {
  it("tolera vazio e lixo", () => {
    expect(parseStoredCart(null)).toEqual([]);
    expect(parseStoredCart("{x")).toEqual([]);
    expect(parseStoredCart(JSON.stringify({ foo: 1 }))).toEqual([]);
  });
  it("aceita item antigo sem `group`", () => {
    const old = JSON.stringify({
      items: [{ cartItemId: "a", id: "1", name: "X", category: "C", qtd: 1, price: 5, addons: [{ id: "1.1", name: "Bacon", price: 6, quantity: 1 }] }],
      total: 11,
    });
    expect(parseStoredCart(old)[0].addons[0].group).toBe("");
  });
});
