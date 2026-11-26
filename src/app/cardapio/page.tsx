"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { useHomeButton } from "@/components/layout/useHomeButton";
import { AddedToast } from "@/components/menu/AddedToast";
import { CartBar } from "@/components/menu/CartBar";
import { CategoryRail } from "@/components/menu/CategoryRail";
import { MenuSection } from "@/components/menu/MenuSection";
import { MenuError, MenuSkeleton } from "@/components/menu/MenuStates";
import { ProductSheet } from "@/components/product/ProductSheet";
import { Mascot } from "@/components/ui/Mascot";
import { useI18n } from "@/lib/i18n/i18n";
import { merch } from "@/config/merch";
import { useCart } from "@/lib/cart/CartProvider";
import { deriveCatalog } from "@/lib/catalog/derive";
import { pickSuggestions, pickUpgrade } from "@/lib/catalog/merchandising";
import { buildGroups, hasRequired, type Selected } from "@/lib/catalog/selection";
import type { Product } from "@/lib/catalog/types";
import { useCatalog } from "@/lib/catalog/useCatalog";
import { useScrollSpy } from "@/lib/useScrollSpy";

const sectionId = (i: number) => `sec-${i}`;

export default function CardapioScreen() {
  const router = useRouter();
  const cart = useCart();
  const { t } = useI18n();
  const { onHome, dialog } = useHomeButton();
  const { data: raw, isLoading, isError, refetch } = useCatalog();
  const catalog = useMemo(() => deriveCatalog(raw, merch), [raw]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const ids = useMemo(() => catalog.categories.map((_, i) => sectionId(i)), [catalog.categories]);
  const activeId = useScrollSpy(ids, scrollRef);

  const [sheetProduct, setSheetProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<{ key: number; product: Product } | null>(null);
  const closeToast = useCallback(() => setToast(null), []);

  const groupsOf = useCallback((p: Product) => buildGroups(p.id, catalog.addons), [catalog.addons]);

  const addToCart = (p: Product, quantity: number, selected: Selected[]) => {
    cart.add(p, quantity, selected);
    setToast({ key: Date.now(), product: p });
  };
  // "+": só abre o sheet quando há escolha obrigatória.
  const quickAdd = (p: Product) =>
    hasRequired(groupsOf(p)) ? setSheetProduct(p) : addToCart(p, 1, []);
  // Toque no card: abre o sheet se houver qualquer adicional.
  const openProduct = (p: Product) =>
    groupsOf(p).length > 0 ? setSheetProduct(p) : addToCart(p, 1, []);
  const jumpTo = (i: number) =>
    document.getElementById(sectionId(i))?.scrollIntoView({ behavior: "smooth", block: "start" });

  const toastSuggestions = useMemo(
    () =>
      toast
        ? pickSuggestions(
            catalog.products,
            merch.suggestions,
            [toast.product.id, ...cart.items.map((i) => i.id)],
            2,
          )
        : [],
    [toast, catalog.products, cart.items],
  );

  const sheetGroups = sheetProduct ? groupsOf(sheetProduct) : [];

  return (
    <main className="relative h-dvh flex flex-col bg-paper overflow-hidden">
      <Header onHome={onHome} />

      {isLoading ? (
        <MenuSkeleton />
      ) : isError ? (
        <MenuError onRetry={() => refetch()} />
      ) : (
        <div className="flex-1 flex min-h-0">
          <CategoryRail
            categories={catalog.categories}
            activeId={activeId}
            idOf={sectionId}
            onSelect={jumpTo}
          />
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-8 pt-8 pb-10 flex flex-col gap-11">
            {/* Faixa da marca: mascote apontando pros produtos (rola junto). */}
            <div className="relative shrink-0 mt-12 h-[210px] bg-brand-red border-[5px] border-ink rounded-[32px] shadow-hard flex items-center pl-[270px] pr-9">
              <Mascot pose="apontando" size={244} className="absolute left-3.5 -top-[70px]" />
              <div className="flex flex-col gap-1.5">
                <p className="font-display text-[64px] leading-none tracking-wide text-brand-yellow">{t.ui.menuBannerTitle}</p>
                <p className="font-ui font-extrabold text-[28px] text-card">{t.ui.menuBannerSub}</p>
              </div>
            </div>
            {catalog.categories.map((c, i) => (
              <MenuSection
                key={c.name}
                id={sectionId(i)}
                category={c}
                onOpen={openProduct}
                onQuickAdd={quickAdd}
              />
            ))}
          </div>
        </div>
      )}

      <CartBar count={cart.count} total={cart.total} onOpen={() => router.push("/checkout")} />

      <AddedToast
        toast={toast ? { key: toast.key, name: toast.product.name } : null}
        suggestions={toastSuggestions}
        onAdd={quickAdd}
        onClose={closeToast}
      />

      {sheetProduct && (
        <ProductSheet
          key={sheetProduct.id}
          product={sheetProduct}
          groups={sheetGroups}
          upgrade={pickUpgrade(sheetGroups, merch.upgradePriority)}
          onClose={() => setSheetProduct(null)}
          onAdd={(p, q, s) => {
            setSheetProduct(null);
            addToCart(p, q, s);
          }}
        />
      )}

      {dialog}
    </main>
  );
}
