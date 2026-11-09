"use client";

import { formatBRL } from "@/lib/format";
import { AddButton } from "@/components/ui/AddButton";
import { Badge } from "@/components/ui/Badge";
import { ProductImage } from "@/components/ui/ProductImage";
import type { ProductCardProps } from "./ProductCard";

/** Produto com foto que ficou sozinho na linha (quantidade ímpar de fotos). */
export function ProductCardWide({ product, badge, addLabel, onOpen, onQuickAdd }: ProductCardProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      className="press h-[270px] bg-card border-[3px] border-ink rounded-[22px] shadow-hard overflow-hidden flex"
    >
      <div className="relative w-[340px] shrink-0 border-r-[3px] border-ink">
        <ProductImage src={product.image_url} alt={product.name} category={product.category} sizes="340px" />
        {badge && <Badge label={badge} className="absolute top-4 left-3" />}
      </div>
      <div className="flex-1 min-w-0 p-6 flex flex-col justify-between">
        <div className="flex flex-col gap-1.5">
          <h3 className="font-ui font-extrabold text-[30px] leading-tight text-ink line-clamp-2">{product.name}</h3>
          <p className="font-ui font-semibold text-[19px] text-muted line-clamp-1">{product.desc}</p>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-display text-5xl leading-none tracking-wide text-brand-red">
            {formatBRL(product.price)}
          </span>
          <AddButton
            size={72}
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
