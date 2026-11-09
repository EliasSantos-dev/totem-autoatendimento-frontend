import { describe, expect, it } from "vitest";
import { deriveCatalog } from "./derive";

const raw = [
  { tipo: "PRATO", categoria: "Bebidas de qualidade", item: "Água", price: 3, codigo_saipos: "1", store_item_enabled: "Y", tamanho: "Único", image_url: "https://x/a.png" },
  { tipo: "PRATO", categoria: "Promo do dia", item: "Combo Gk salada", price: 30, codigo_saipos: "2", store_item_enabled: "Y", tamanho: "Único" },
  { tipo: "PRATO", categoria: "Diversos", item: "Lixo", price: 0, codigo_saipos: "3", store_item_enabled: "Y" },
  { tipo: "PRATO", categoria: "Promo do dia", item: "Trio Gk", price: 0, codigo_saipos: "4", store_item_enabled: "Y" },
  { tipo: "COMPLEMENTO", categoria: "Promo do dia", item: "Trio Gk", complemento: "Burger nº 1", complemento_item: "Gk bacon", price: 0, codigo_saipos: "4.10", store_item_enabled: "Y", min_choices: 1, max_choices: 1 },
  { tipo: "PRATO", categoria: "Bomboniere ", item: "Bala", price: 1, codigo_saipos: "5", store_item_enabled: "Y" },
  { tipo: "PRATO", categoria: "Promo do dia", item: "Desativado", price: 10, codigo_saipos: "6", store_item_enabled: "N" },
  { tipo: "PRATO", categoria: "Bebidas de qualidade", item: "Suco", price: 8, codigo_saipos: "7", store_item_enabled: "Y", tamanho: "500ml" },
];
const cfg = {
  categoryOrder: ["Promo do dia", "Bebidas de qualidade"],
  railLabels: { "Bebidas de qualidade": "Bebidas" },
};

describe("deriveCatalog", () => {
  const { products, addons, categories } = deriveCatalog(raw, cfg);

  it("esconde desativados e R$ 0 sem adicionais; mantém R$ 0 com adicionais", () => {
    expect(products.map((p) => p.id).sort()).toEqual(["1", "2", "4", "5", "7"]);
  });

  it("mapeia o adicional pelos campos de complemento", () => {
    expect(addons).toEqual([
      { id: "4.10", name: "Gk bacon", price: 0, group: "Burger nº 1", min: 1, max: 1 },
    ]);
  });

  it("ordena as categorias pela config e manda as não listadas pro fim", () => {
    expect(categories.map((c) => c.name)).toEqual([
      "Promo do dia",
      "Bebidas de qualidade",
      "Bomboniere",
    ]);
  });

  it("agrupa produtos por categoria mantendo a ordem da Saipos", () => {
    expect(categories[0].products.map((p) => p.id)).toEqual(["2", "4"]);
  });

  it("aplica o rótulo curto do rail", () => {
    expect(categories[1].label).toBe("Bebidas");
    expect(categories[0].label).toBe("Promo do dia");
  });

  it("descrição = tamanho quando não é Único, senão a categoria", () => {
    expect(products.find((p) => p.id === "7")?.desc).toBe("500ml");
    expect(products.find((p) => p.id === "1")?.desc).toBe("Bebidas de qualidade");
  });

  it("devolve vazio sem dados", () => {
    expect(deriveCatalog(undefined, cfg)).toEqual({ products: [], addons: [], categories: [] });
  });
});
