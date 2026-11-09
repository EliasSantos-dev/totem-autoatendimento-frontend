"use client";

import { merch } from "@/config/merch";
import { badgeFor } from "@/lib/catalog/merchandising";
import { layoutSection } from "@/lib/catalog/sections";
import type { Category, Product } from "@/lib/catalog/types";
import { fill } from "@/lib/i18n/fill";
import { useI18n } from "@/lib/i18n/i18n";
import { ProductCard } from "./ProductCard";
import { ProductCardWide } from "./ProductCardWide";
import { ProductRow } from "./ProductRow";

interface MenuSectionProps {
  id: string;
  category: Category;
  onOpen: (p: Product) => void;
  onQuickAdd: (p: Product) => void;
}

export function MenuSection({ id, category, onOpen, onQuickAdd }: MenuSectionProps) {
  const { t } = useI18n();
  const { cards, wide, rows } = layoutSection(category.products);
  const n = category.products.length;
  const props = (p: Product) => ({
    product: p,
    addLabel: t.ui.add,
    onOpen: () => onOpen(p),
    onQuickAdd: () => onQuickAdd(p),
  });

  return (
    <section id={id} className="scroll-mt-6 flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-[60px] leading-none tracking-wide text-brand-red uppercase">
            {category.name}
          </h2>
          <span className="shrink-0 font-ui font-bold text-xl text-muted">
            {n === 1 ? t.ui.itemOne : fill(t.ui.itemMany, { n })}
          </span>
        </div>
        <span className="w-[120px] h-2 rounded bg-brand-yellow" />
      </div>

      {cards.length > 0 && (
        <div className="grid grid-cols-2 gap-6">
          {cards.map((p) => (
            <ProductCard key={p.id} badge={badgeFor(p.id, merch.badges)} {...props(p)} />
          ))}
        </div>
      )}
      {wide && <ProductCardWide badge={badgeFor(wide.id, merch.badges)} {...props(wide)} />}
      {rows.length > 0 && (
        <div className="flex flex-col gap-3">
          {rows.map((p) => (
            <ProductRow key={p.id} {...props(p)} />
          ))}
        </div>
      )}
    </section>
  );
}
