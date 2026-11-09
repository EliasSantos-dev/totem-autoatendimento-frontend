import type { MerchConfig } from "@/config/merch";
import type { RawCatalogItem } from "./useCatalog";
import type { Addon, Catalog, Category, Product } from "./types";

export const norm = (s: string) => s.trim().toLowerCase();

/** O prefixo antes do ponto no codigo_saipos do complemento é o produto pai. */
export const parentId = (addon: Addon) => addon.id.split(".")[0];

function toProduct(item: RawCatalogItem): Product | null {
  if (item.tipo !== "PRATO" || item.store_item_enabled === "N") return null;
  const category = String(item.categoria ?? "").trim();
  return {
    id: String(item.codigo_saipos),
    name: String(item.item).trim(),
    price: Number(item.price) || 0,
    desc:
      item.tamanho && item.tamanho !== "Único" ? String(item.tamanho) : category,
    category,
    image_url: item.image_url ? String(item.image_url) : undefined,
  };
}

function toAddon(item: RawCatalogItem): Addon | null {
  if (item.tipo !== "COMPLEMENTO" || item.store_item_enabled !== "Y") return null;
  return {
    id: String(item.codigo_saipos),
    // `item` é o nome do PRODUTO pai — a opção é `complemento_item`.
    name: String(item.complemento_item || item.item).trim(),
    price: Number(item.price) || 0,
    group: String(item.complemento || "Adicionais").trim(),
    min: Number(item.min_choices) || 0,
    max: Number(item.max_choices) || 99,
  };
}

export function deriveCatalog(
  raw: RawCatalogItem[] | undefined,
  merch: Pick<MerchConfig, "categoryOrder" | "railLabels">,
): Catalog {
  if (!raw) return { products: [], addons: [], categories: [] };

  const addons = raw.map(toAddon).filter((a): a is Addon => a !== null);
  const withAddons = new Set(addons.map(parentId));

  // Esconde itens-lixo da Saipos: R$ 0 sem nenhum grupo (ex.: "Diversos").
  // Combos R$ 0 montados por escolhas (ex.: "Trio Gk") ficam.
  const products = raw
    .map(toProduct)
    .filter((p): p is Product => p !== null)
    .filter((p) => p.price > 0 || withAddons.has(p.id));

  const byCategory = new Map<string, Product[]>();
  for (const p of products) {
    const list = byCategory.get(p.category) ?? [];
    list.push(p);
    byCategory.set(p.category, list);
  }

  const rank = (name: string) => {
    const i = merch.categoryOrder.findIndex((c) => norm(c) === norm(name));
    return i === -1 ? Number.MAX_SAFE_INTEGER : i;
  };
  const labelOf = (name: string) =>
    Object.entries(merch.railLabels).find(([k]) => norm(k) === norm(name))?.[1] ??
    name;

  const categories: Category[] = [...byCategory.keys()]
    .map((name, saiposIndex) => ({ name, saiposIndex }))
    .sort((a, b) => rank(a.name) - rank(b.name) || a.saiposIndex - b.saiposIndex)
    .map(({ name }) => ({
      name,
      label: labelOf(name),
      products: byCategory.get(name) ?? [],
    }));

  return { products, addons, categories };
}
