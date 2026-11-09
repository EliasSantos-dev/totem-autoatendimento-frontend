"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import type { Addon, Group, Product } from "@/lib/catalog/types";
import { addonsTotal, chooseOption, missingGroups, qtyOf, type Selected } from "@/lib/catalog/selection";
import { formatBRL } from "@/lib/format";
import { fill } from "@/lib/i18n/fill";
import { useI18n } from "@/lib/i18n/i18n";
import { Button } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { AddonGroup } from "./AddonGroup";
import { UpgradeCard } from "./UpgradeCard";

interface ProductSheetProps {
  product: Product;
  groups: Group[];
  upgrade: { group: Group; option: Addon } | null;
  onClose: () => void;
  onAdd: (product: Product, quantity: number, selected: Selected[]) => void;
}

/**
 * Bottom-sheet do produto. Ordem: obrigatórios → upgrade em destaque → opcionais.
 * O pai monta com `key={product.id}` para zerar o estado a cada produto.
 */
export function ProductSheet({ product, groups, upgrade, onClose, onAdd }: ProductSheetProps) {
  const { t } = useI18n();
  const [quantity, setQuantity] = useState(1);
  const [selected, setSelected] = useState<Selected[]>([]);

  const required = groups.filter((g) => g.min >= 1);
  const optional = groups.filter((g) => g.min === 0);
  const missing = missingGroups(groups, selected);
  const total = (product.price + addonsTotal(selected)) * quantity;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 bg-ink/70 flex items-end"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ type: "spring", damping: 32, stiffness: 320 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full h-[91dvh] bg-paper border-4 border-b-0 border-ink rounded-t-[44px] overflow-hidden flex flex-col"
      >
        <div className={`relative shrink-0 border-b-4 border-ink ${product.image_url ? "h-[470px]" : "h-[220px]"}`}>
          <ProductImage src={product.image_url} alt={product.name} category={product.category} sizes="1080px" priority />
          <button
            type="button"
            aria-label="Fechar"
            onClick={onClose}
            className="press absolute top-6 right-7 w-[76px] h-[76px] rounded-full bg-card border-[3px] border-ink shadow-hard-xs flex items-center justify-center"
          >
            <X size={40} strokeWidth={2.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-10 pt-7 pb-6 flex flex-col gap-[30px]">
          <div className="flex items-end justify-between gap-5">
            <div className="min-w-0">
              <h2 className="font-display text-[70px] leading-none tracking-wide text-ink uppercase">{product.name}</h2>
              <p className="font-ui font-bold text-2xl text-muted mt-1">{product.desc}</p>
            </div>
            <span className="shrink-0 font-display text-[50px] leading-none tracking-wide text-brand-red">
              {formatBRL(product.price)}
            </span>
          </div>

          {required.map((g) => (
            <AddonGroup key={g.name} group={g} selected={selected} onChange={setSelected} />
          ))}
          {upgrade && (
            <UpgradeCard
              option={upgrade.option}
              chosen={qtyOf(selected, upgrade.option.id) > 0}
              onChoose={() => setSelected((s) => chooseOption(s, upgrade.group, upgrade.option))}
            />
          )}
          {optional.map((g) => (
            <AddonGroup key={g.name} group={g} selected={selected} onChange={setSelected} />
          ))}
        </div>

        <div className="shrink-0 bg-card border-t-[3px] border-ink px-10 pt-6 pb-8 flex items-center gap-6">
          <QuantityStepper value={quantity} onChange={setQuantity} min={1} size={76} />
          <Button
            variant="cta"
            disabled={missing.length > 0}
            onClick={() => onAdd(product, quantity, selected)}
            className="flex-1 h-[116px] px-6"
          >
            {missing.length > 0 ? (
              <span className="font-ui font-black text-[26px] tracking-normal">
                {fill(t.ui.choose, { groups: missing.map((g) => g.name).join(", ") })}
              </span>
            ) : (
              <>
                <span className="text-[54px] leading-none">{t.ui.add}</span>
                <span className="text-[54px] leading-none text-card">{formatBRL(total)}</span>
              </>
            )}
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
