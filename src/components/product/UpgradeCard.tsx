"use client";

import { Check, Plus } from "lucide-react";
import { Mascot } from "@/components/ui/Mascot";
import type { Addon } from "@/lib/catalog/types";
import { formatAddonPrice } from "@/lib/format";
import { useI18n } from "@/lib/i18n/i18n";

interface UpgradeCardProps {
  option: Addon;
  chosen: boolean;
  onChoose: () => void;
}

/** "TURBINE SEU BURGER" — o upgrade em destaque (merch.upgradePriority). */
export function UpgradeCard({ option, chosen, onChoose }: UpgradeCardProps) {
  const { t } = useI18n();
  return (
    <div className="rounded-3xl bg-brand-red border-[3px] border-ink shadow-hard px-6 py-[22px] flex items-center gap-5">
      {/* Mascote com a bandeja vendendo o upgrade (vaza por cima do card). */}
      <span className="relative shrink-0 w-[110px] self-stretch">
        <Mascot pose="bandeja" size={130} className="absolute -left-2 -top-[48px]" />
      </span>
      <div className="flex-1 min-w-0">
        <p className="font-display text-[40px] leading-none tracking-wide text-brand-yellow">{t.ui.boost}</p>
        <p className="font-ui font-extrabold text-2xl text-card mt-1">
          {option.name}
          {option.price > 0 ? `  ·  ${formatAddonPrice(option.price)}` : ""}
        </p>
      </div>
      <button
        type="button"
        onClick={onChoose}
        className={`press shrink-0 rounded-[18px] border-[3px] border-ink px-[26px] py-4 flex items-center gap-2 ${
          chosen ? "bg-success text-card" : "bg-brand-yellow text-ink"
        }`}
      >
        {chosen ? <Check size={28} strokeWidth={3} /> : <Plus size={28} strokeWidth={3} />}
        <span className="font-display text-4xl leading-none tracking-wide">{t.ui.want}</span>
      </button>
    </div>
  );
}
