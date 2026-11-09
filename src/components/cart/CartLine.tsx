"use client";

import { Trash2 } from "lucide-react";
import { addonSummary, lineTotal, type CartItem } from "@/lib/cart/cart";
import { formatBRL } from "@/lib/format";
import { ProductImage } from "@/components/ui/ProductImage";
import { QuantityStepper } from "@/components/ui/QuantityStepper";

interface CartLineProps {
  item: CartItem;
  onQty: (qtd: number) => void;
  onRemove: () => void;
}

/** Linha do carrinho com stepper inline ("–" desabilitado em 1) e lixeira. */
export function CartLine({ item, onQty, onRemove }: CartLineProps) {
  const summary = addonSummary(item.addons);
  return (
    <div className="bg-card border-[2.5px] border-ink rounded-[20px] p-3.5 flex items-center gap-[18px]">
      <div className="relative w-28 h-28 shrink-0 rounded-[14px] border-2 border-ink overflow-hidden">
        <ProductImage src={item.image_url} alt={item.name} category={item.category} sizes="112px" iconSize={52} />
      </div>
      <div className="flex-1 min-w-0 flex flex-col gap-1">
        <p className="font-ui font-extrabold text-[26px] text-ink line-clamp-1">{item.name}</p>
        {summary && <p className="font-ui font-semibold text-[19px] text-muted line-clamp-2">{summary}</p>}
        <p className="font-display text-[38px] leading-none tracking-wide text-brand-red">{formatBRL(lineTotal(item))}</p>
      </div>
      <QuantityStepper value={item.qtd} min={1} onChange={onQty} />
      <button
        type="button"
        aria-label="Remover"
        onClick={onRemove}
        className="w-[58px] h-[58px] shrink-0 flex items-center justify-center"
      >
        <Trash2 size={30} className="text-muted" />
      </button>
    </div>
  );
}
