import type { BadgeLabel, MerchConfig } from "@/config/merch";
import { norm } from "./derive";
import type { Addon, Group, Product } from "./types";

export function badgeFor(
  productId: string,
  badges: MerchConfig["badges"],
): BadgeLabel | null {
  return badges[productId] ?? null;
}

/** Prioriza categorias que rendem boas fotos de vitrine (burgers/combos). */
export function featuredScore(category: string): number {
  const c = category.toLowerCase();
  if (c.includes("burger") || c.includes("smash") || c.includes("saiyajin")) return 3;
  if (c.includes("combo") || c.includes("oferta") || c.includes("promo")) return 2;
  if (c.includes("batata") || c.includes("entrada")) return 1;
  return 0;
}

/** Destaques da tela de atração: com selo primeiro, depois por categoria. */
export function pickFeatured(
  products: Product[],
  badges: MerchConfig["badges"],
  limit = 6,
): Product[] {
  const eligible = products.filter((p) => p.image_url && p.price > 0);
  const badged = eligible.filter((p) => badges[p.id]);
  const rest = eligible
    .filter((p) => !badges[p.id])
    .sort((a, b) => featuredScore(b.category) - featuredScore(a.category));
  return [...badged, ...rest].slice(0, limit);
}

/** A opção (de qualquer grupo) que casa primeiro com a lista de prioridade. */
export function pickUpgrade(
  groups: Group[],
  priority: string[],
): { group: Group; option: Addon } | null {
  for (const wanted of priority) {
    for (const group of groups) {
      const option = group.options.find((o) => norm(o.name) === norm(wanted));
      if (option) return { group, option };
    }
  }
  return null;
}

/** Sugestões na ordem da config, ignorando excluídos e ids que não existem. */
export function pickSuggestions(
  products: Product[],
  suggestionIds: string[],
  excludeIds: string[],
  limit: number,
): Product[] {
  const byId = new Map(products.map((p) => [p.id, p]));
  const exclude = new Set(excludeIds);
  return suggestionIds
    .filter((id) => !exclude.has(id))
    .map((id) => byId.get(id))
    .filter((p): p is Product => !!p)
    .slice(0, limit);
}
