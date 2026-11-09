"use client";

import { ArrowRight, ShoppingBag } from "lucide-react";
import { formatBRL } from "@/lib/format";
import { useI18n } from "@/lib/i18n/i18n";

interface CartBarProps {
  count: number;
  total: number;
  onOpen: () => void;
}

/** Barra fixa no rodapé do cardápio. Some com carrinho vazio. */
export function CartBar({ count, total, onOpen }: CartBarProps) {
  const { t } = useI18n();
  if (count === 0) return null;
  return (
    <div className="shrink-0 bg-ink px-9 py-[26px] flex items-center justify-between">
      <div className="flex items-center gap-[22px]">
        <div className="relative w-[84px] h-[84px] rounded-[20px] bg-brand-red border-[3px] border-card flex items-center justify-center">
          <ShoppingBag size={44} strokeWidth={2.2} className="text-card" />
          <span className="absolute -top-3.5 -right-3.5 w-[42px] h-[42px] rounded-full bg-brand-yellow border-[2.5px] border-ink flex items-center justify-center font-display text-[28px] leading-none text-ink">
            {count}
          </span>
        </div>
        <div className="flex flex-col">
          <span className="font-ui font-bold text-xl text-card/70">{t.ui.yourOrder}</span>
          <span className="font-display text-[56px] leading-none tracking-wide text-brand-yellow">
            {formatBRL(total)}
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={onOpen}
        className="press bg-brand-red border-[3px] border-brand-yellow rounded-[22px] px-[34px] py-5 flex items-center gap-3.5"
      >
        <span className="font-display text-[44px] leading-none tracking-widest text-brand-yellow">{t.ui.viewOrder}</span>
        <ArrowRight size={40} strokeWidth={3} className="text-brand-yellow" />
      </button>
    </div>
  );
}
