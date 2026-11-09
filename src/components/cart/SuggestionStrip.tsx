"use client";

import type { Product } from "@/lib/catalog/types";
import { formatBRL } from "@/lib/format";
import { useI18n } from "@/lib/i18n/i18n";
import { AddButton } from "@/components/ui/AddButton";
import { ProductImage } from "@/components/ui/ProductImage";

/** "QUE TAL ADICIONAR?" — 4 sugestões com "+" de um toque. */
export function SuggestionStrip({ products, onAdd }: { products: Product[]; onAdd: (p: Product) => void }) {
  const { t } = useI18n();
  if (products.length === 0) return null;
  return (
    <section className="flex flex-col gap-3.5">
      <h2 className="font-display text-[44px] leading-none tracking-wide text-ink">{t.ui.suggestTitle}</h2>
      <div className="grid grid-cols-4 gap-3.5">
        {products.map((p) => (
          <div key={p.id} className="bg-card border-[2.5px] border-ink rounded-[18px] overflow-hidden">
            <div className="relative h-[120px] border-b-2 border-ink">
              <ProductImage src={p.image_url} alt={p.name} category={p.category} sizes="230px" iconSize={52} />
            </div>
            <div className="px-3 py-2.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-ui font-extrabold text-lg text-ink truncate">{p.name}</p>
                <p className="font-display text-[26px] leading-none text-brand-red">{formatBRL(p.price)}</p>
              </div>
              <AddButton size={46} label={t.ui.add} onClick={() => onAdd(p)} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
