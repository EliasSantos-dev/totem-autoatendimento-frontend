"use client";

import type { BadgeLabel } from "@/config/merch";
import type { Product } from "@/lib/catalog/types";
import { formatBRL } from "@/lib/format";
import { AddButton } from "@/components/ui/AddButton";
import { Badge } from "@/components/ui/Badge";
import { ProductImage } from "@/components/ui/ProductImage";

export interface ProductCardProps {
  product: Product;
  badge: BadgeLabel | null;
  addLabel: string;
  onOpen: () => void;
  onQuickAdd: () => void;
}

/** Produto com foto (grade de 2 colunas). */
export function ProductCard({ product, badge, addLabel, onOpen, onQuickAdd }: ProductCardProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      className="press h-full bg-card border-[3px] border-ink rounded-[22px] shadow-hard overflow-hidden flex flex-col"
    >
      <div className="relative h-[230px] shrink-0 border-b-[3px] border-ink">
        <ProductImage src={product.image_url} alt={product.name} category={product.category} sizes="400px" />
        {badge && <Badge label={badge} className="absolute top-4 left-3.5" />}
      </div>
      <div className="flex-1 px-5 pt-[18px] pb-5 flex flex-col gap-1.5">
        <h3 className="font-ui font-extrabold text-[26px] leading-tight text-ink line-clamp-2">{product.name}</h3>
        <p className="font-ui font-semibold text-lg text-muted line-clamp-1">{product.desc}</p>
        <div className="mt-auto pt-2 flex items-center justify-between">
          <span className="font-display text-[44px] leading-none tracking-wide text-brand-red">
            {formatBRL(product.price)}
          </span>
          <AddButton
            label={addLabel}
            onClick={(e) => {
              e.stopPropagation();
              onQuickAdd();
            }}
          />
        </div>
      </div>
    </div>
  );
}
