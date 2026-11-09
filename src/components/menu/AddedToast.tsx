"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import type { Product } from "@/lib/catalog/types";
import { formatBRL } from "@/lib/format";
import { fill } from "@/lib/i18n/fill";
import { useI18n } from "@/lib/i18n/i18n";
import { AddButton } from "@/components/ui/AddButton";
import { ProductImage } from "@/components/ui/ProductImage";

interface AddedToastProps {
  /** `key` muda a cada adição (reinicia o timer); null = escondido. */
  toast: { key: number; name: string } | null;
  suggestions: Product[];
  onAdd: (p: Product) => void;
  onClose: () => void;
}

/** "X adicionado! Combina com:" — não bloqueia, some sozinho em 6s. */
export function AddedToast({ toast, suggestions, onAdd, onClose }: AddedToastProps) {
  const { t } = useI18n();

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(onClose, 6000);
    return () => clearTimeout(id);
  }, [toast, onClose]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.key}
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="absolute left-[228px] right-8 bottom-[160px] z-40 bg-card border-[3px] border-ink rounded-3xl shadow-hard px-[22px] pt-5 pb-4 flex flex-col gap-3.5"
        >
          <div className="flex items-center gap-3.5">
            <span className="shrink-0 w-12 h-12 rounded-full bg-success flex items-center justify-center">
              <Check size={30} strokeWidth={3} className="text-card" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="font-ui font-extrabold text-[26px] text-ink truncate">
                {fill(t.ui.added, { name: toast.name })}
              </p>
              {suggestions.length > 0 && (
                <p className="font-ui font-bold text-[19px] text-muted">{t.ui.goesWellWith}</p>
              )}
            </div>
            <button type="button" aria-label="Fechar" onClick={onClose} className="shrink-0">
              <X size={34} className="text-muted" />
            </button>
          </div>

          {suggestions.length > 0 && (
            <div className="flex gap-3.5">
              {suggestions.map((p) => (
                <div
                  key={p.id}
                  className="flex-1 min-w-0 bg-paper border-2 border-ink rounded-2xl p-2.5 flex items-center gap-3"
                >
                  <div className="relative w-16 h-16 shrink-0 rounded-xl overflow-hidden">
                    <ProductImage src={p.image_url} alt={p.name} category={p.category} sizes="64px" iconSize={32} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-ui font-extrabold text-[19px] text-ink truncate">{p.name}</p>
                    <p className="font-display text-[28px] leading-none text-brand-red">{formatBRL(p.price)}</p>
                  </div>
                  <AddButton size={50} label={t.ui.add} onClick={() => onAdd(p)} />
                </div>
              ))}
            </div>
          )}

          <div className="h-1.5 rounded-full bg-ink/10 overflow-hidden">
            <div className="h-full bg-brand-yellow origin-left animate-timer" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
