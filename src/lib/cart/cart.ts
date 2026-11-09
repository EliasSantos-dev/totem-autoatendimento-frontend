import type { Product } from "@/lib/catalog/types";
import type { Selected } from "@/lib/catalog/selection";

export interface CartAddon {
  id: string;
  name: string;
  price: number;
  quantity: number;
  group: string;
}

export interface CartItem {
  cartItemId: string;
  id: string;
  name: string;
  category: string;
  image_url?: string;
  qtd: number;
  price: number;
  addons: CartAddon[];
}

export type CartAction =
  | { type: "add"; product: Product; quantity: number; selected: Selected[] }
  | { type: "setQty"; cartItemId: string; qtd: number }
  | { type: "remove"; cartItemId: string }
  | { type: "clear" }
  | { type: "hydrate"; items: CartItem[] };

export function makeCartItemId(productId: string, selected: Selected[]): string {
  const hash = selected
    .map((s) => `${s.addon.id}:${s.quantity}`)
    .sort()
    .join("|");
  return `${productId}-${hash}`;
}

export function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "add": {
      const { product, quantity, selected } = action;
      const cartItemId = makeCartItemId(product.id, selected);
      if (state.some((i) => i.cartItemId === cartItemId)) {
        return state.map((i) =>
          i.cartItemId === cartItemId ? { ...i, qtd: i.qtd + quantity } : i,
        );
      }
      return [
        ...state,
        {
          cartItemId,
          id: product.id,
          name: product.name,
          category: product.category,
          image_url: product.image_url,
          qtd: quantity,
          price: product.price,
          addons: selected.map((s) => ({
            id: s.addon.id,
            name: s.addon.name,
            price: s.addon.price,
            quantity: s.quantity,
            group: s.addon.group,
          })),
        },
      ];
    }
    case "setQty":
      return state.map((i) =>
        i.cartItemId === action.cartItemId ? { ...i, qtd: Math.max(1, action.qtd) } : i,
      );
    case "remove":
      return state.filter((i) => i.cartItemId !== action.cartItemId);
    case "clear":
      return [];
    case "hydrate":
      return action.items;
  }
}

export const lineUnitPrice = (i: CartItem) =>
  i.price + i.addons.reduce((t, a) => t + a.price * a.quantity, 0);
export const lineTotal = (i: CartItem) => lineUnitPrice(i) * i.qtd;
export const cartTotal = (items: CartItem[]) => items.reduce((t, i) => t + lineTotal(i), 0);
export const cartCount = (items: CartItem[]) => items.reduce((t, i) => t + i.qtd, 0);

/** "Maionese Caseira: Sim  ·  + Bacon ×2" — detalhe da linha no carrinho. */
export function addonSummary(addons: CartAddon[]): string {
  return addons
    .map((a) => {
      if (a.price === 0) return a.group ? `${a.group}: ${a.name}` : a.name;
      return `+ ${a.name}${a.quantity > 1 ? ` ×${a.quantity}` : ""}`;
    })
    .join("  ·  ");
}

/** Itens do POST /orders/checkout — formato idêntico ao que o backend já recebe. */
export function toCheckoutItems(items: CartItem[]) {
  return items.map((i) => ({
    saiposId: i.id,
    name: i.name || i.id,
    quantity: i.qtd,
    price: i.price,
    choice_items: i.addons.map((a) => ({
      integration_code: a.id,
      desc_item: a.name,
      quantity: a.quantity,
      unit_price: a.price,
    })),
  }));
}

/** Lê `{ items, total }` do sessionStorage, tolerando lixo e itens antigos sem `group`. */
export function parseStoredCart(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const parsed: { items?: CartItem[] } = JSON.parse(raw);
    if (!Array.isArray(parsed?.items)) return [];
    return parsed.items.map((i) => ({
      ...i,
      addons: (i.addons ?? []).map((a) => ({ ...a, group: a.group ?? "" })),
    }));
  } catch {
    return [];
  }
}
