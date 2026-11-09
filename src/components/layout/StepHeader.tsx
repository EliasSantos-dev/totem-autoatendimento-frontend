"use client";

import React from "react";
import { Check } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n";

/** Progresso do fluxo: Seu pedido → Pagamento → Retirada. */
export function StepHeader({ active }: { active: 0 | 1 | 2 }) {
  const { t } = useI18n();
  return (
    <div className="shrink-0 bg-card border-b-2 border-ink px-10 py-5 flex items-center gap-3.5">
      {t.ui.steps.map((label, i) => {
        const done = i < active;
        const on = i === active;
        return (
          <React.Fragment key={label}>
            <div className="flex items-center gap-2.5 shrink-0">
              <span
                className={`w-11 h-11 rounded-full border-[2.5px] border-ink flex items-center justify-center ${
                  on ? "bg-brand-red" : done ? "bg-success" : "bg-card"
                }`}
              >
                {done ? (
                  <Check size={24} strokeWidth={3} className="text-card" />
                ) : (
                  <span className={`font-display text-[28px] leading-none ${on ? "text-brand-yellow" : "text-ink"}`}>
                    {i + 1}
                  </span>
                )}
              </span>
              <span className={`font-ui text-[22px] ${on ? "font-black text-ink" : "font-bold text-muted"}`}>
                {label}
              </span>
            </div>
            {i < t.ui.steps.length - 1 && (
              <span className={`h-[3px] flex-1 rounded ${done ? "bg-success" : "bg-ink/15"}`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
