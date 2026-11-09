"use client";

import { categoryIcon } from "@/lib/catalog/categoryIcon";
import { formatBRL } from "@/lib/format";
import { AddButton } from "@/components/ui/AddButton";
import type { ProductCardProps } from "./ProductCard";

/** Produto sem foto: linha compacta (não desperdiça espaço com placeholder). */
export function ProductRow({ product, addLabel, onOpen, onQuickAdd }: Omit<ProductCardProps, "badge">) {
  const Icon = categoryIcon(product.category);
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      className="press bg-card border-[2.5px] border-ink rounded-[18px] px-4 py-3.5 flex items-center gap-[18px]"
    >
      <span className="shrink-0 w-[76px] h-[76px] rounded-[14px] bg-brand-yellow border-2 border-ink flex items-center justify-center">
        <Icon size={42} strokeWidth={2.2} className="text-brand-red" />
      </span>
      <div className="flex-1 min-w-0">
        <p className="font-ui font-extrabold text-2xl text-ink line-clamp-1">{product.name}</p>
        <p className="font-ui font-semibold text-[17px] text-muted line-clamp-1">{product.desc}</p>
      </div>
      <span className="shrink-0 font-display text-[38px] leading-none tracking-wide text-brand-red">
        {formatBRL(product.price)}
      </span>
      <AddButton
        size={60}
        label={addLabel}
        onClick={(e) => {
          e.stopPropagation();
          onQuickAdd();
        }}
      />
    </div>
  );
}
