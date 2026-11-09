"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";
import type { Product } from "@/lib/catalog/types";
import type { Selected } from "@/lib/catalog/selection";
import { CART_KEY } from "@/lib/session";
import { cartCount, cartReducer, cartTotal, parseStoredCart, type CartItem } from "./cart";

interface CartContextValue {
  items: CartItem[];
  count: number;
  total: number;
  add: (product: Product, quantity: number, selected: Selected[]) => void;
  setQty: (cartItemId: string, qtd: number) => void;
  remove: (cartItemId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

/** Fonte única do carrinho. Persiste em sessionStorage no formato `{ items, total }`. */
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, []);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    dispatch({ type: "hydrate", items: parseStoredCart(sessionStorage.getItem(CART_KEY)) });
    setReady(true);
  }, []);

  // Só grava depois de hidratar (senão o [] inicial apagaria o carrinho salvo).
  useEffect(() => {
    if (!ready) return;
    if (items.length === 0) sessionStorage.removeItem(CART_KEY);
    else sessionStorage.setItem(CART_KEY, JSON.stringify({ items, total: cartTotal(items) }));
  }, [items, ready]);

  const add = useCallback(
    (product: Product, quantity: number, selected: Selected[]) =>
      dispatch({ type: "add", product, quantity, selected }),
    [],
  );
  const setQty = useCallback(
    (cartItemId: string, qtd: number) => dispatch({ type: "setQty", cartItemId, qtd }),
    [],
  );
  const remove = useCallback(
    (cartItemId: string) => dispatch({ type: "remove", cartItemId }),
    [],
  );
  const clear = useCallback(() => dispatch({ type: "clear" }), []);

  const value = useMemo(
    () => ({ items, count: cartCount(items), total: cartTotal(items), add, setQty, remove, clear }),
    [items, add, setQty, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart precisa estar dentro de <CartProvider>");
  return ctx;
}
