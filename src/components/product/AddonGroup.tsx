"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import type { Group } from "@/lib/catalog/types";
import { groupCount, qtyOf, selectSingle, stepAddon, type Selected } from "@/lib/catalog/selection";
import { formatAddonPrice } from "@/lib/format";
import { fill } from "@/lib/i18n/fill";
import { useI18n } from "@/lib/i18n/i18n";
import { QuantityStepper } from "@/components/ui/QuantityStepper";

const VISIBLE = 5;

interface AddonGroupProps {
  group: Group;
  selected: Selected[];
  onChange: (next: Selected[]) => void;
}

/** Um grupo de adicionais: escolha única (cartões) ou múltipla (steppers). */
export function AddonGroup({ group, selected, onChange }: AddonGroupProps) {
  const { t } = useI18n();
  const [expanded, setExpanded] = useState(false);
  const count = groupCount(selected, group);
  const required = group.min >= 1;
  const done = required && count >= group.min;
  const single = group.max === 1;
  const options = expanded ? group.options : group.options.slice(0, VISIBLE);
  const hidden = group.options.length - VISIBLE;
  const chip = required
    ? fill(t.ui.required, { n: group.min })
    : group.max < 90
      ? fill(t.ui.optionalUpTo, { n: group.max })
      : t.ui.optional;

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-ui font-black text-[30px] text-ink">{group.name}</h3>
        <span
          className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-full border-2 font-ui font-black text-[17px] tracking-wide ${
            done
              ? "bg-success border-success text-card"
              : required
                ? "bg-brand-red border-ink text-card"
                : "bg-card border-ink text-ink"
          }`}
        >
          {done && <Check size={20} strokeWidth={3} />}
          {chip}
        </span>
      </div>

      {single ? (
        <div className="grid grid-cols-2 gap-4">
          {options.map((o) => {
            const on = qtyOf(selected, o.id) > 0;
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => onChange(selectSingle(selected, group, o))}
                className={`press text-left rounded-[20px] p-[22px] flex items-center gap-4 border-ink ${
                  on ? "bg-brand-yellow border-[3px] shadow-hard-sm" : "bg-card border-2"
                }`}
              >
                <span className="shrink-0 w-9 h-9 rounded-full bg-card border-[3px] border-ink flex items-center justify-center">
                  {on && <span className="w-[18px] h-[18px] rounded-full bg-brand-red" />}
                </span>
                <span className="flex-1 font-ui font-extrabold text-2xl text-ink">{o.name}</span>
                {o.price > 0 && (
                  <span className="shrink-0 font-ui font-bold text-lg text-muted">{formatAddonPrice(o.price)}</span>
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {options.map((o) => {
            const q = qtyOf(selected, o.id);
            return (
              <div
                key={o.id}
                className={`rounded-2xl px-[18px] py-3.5 flex items-center gap-4 border-ink ${
                  q > 0 ? "bg-brand-yellow/25 border-[2.5px]" : "bg-card border-[1.5px]"
                }`}
              >
                <div className="flex-1 min-w-0">
                  <p className="font-ui font-extrabold text-[23px] text-ink">{o.name}</p>
                  {o.price > 0 && (
                    <p className="font-ui font-bold text-[19px] text-muted">{formatAddonPrice(o.price)}</p>
                  )}
                </div>
                <QuantityStepper
                  value={q}
                  size={56}
                  max={q + Math.max(0, group.max - count)}
                  onChange={(next) => onChange(stepAddon(selected, group, o, next - q))}
                />
              </div>
            );
          })}
        </div>
      )}

      {hidden > 0 && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="self-center flex items-center gap-2.5 py-3.5 font-ui font-black text-[22px] text-brand-red"
        >
          {expanded ? t.ui.seeLess : fill(t.ui.seeMore, { n: hidden })}
          <ChevronDown size={28} strokeWidth={3} className={expanded ? "rotate-180" : ""} />
        </button>
      )}
    </section>
  );
}
