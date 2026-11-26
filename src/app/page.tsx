"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Mascot } from "@/components/ui/Mascot";
import { ProductImage } from "@/components/ui/ProductImage";
import { merch } from "@/config/merch";
import { deriveCatalog } from "@/lib/catalog/derive";
import { badgeFor, pickFeatured } from "@/lib/catalog/merchandising";
import { useCatalog } from "@/lib/catalog/useCatalog";
import { formatBRL } from "@/lib/format";
import { useI18n } from "@/lib/i18n/i18n";
import type { Language } from "@/lib/i18n/translations";

const LANGS: Language[] = ["pt", "en", "es"];

export default function AttractScreen() {
  const router = useRouter();
  const { t, language, setLanguage } = useI18n();

  // Mesmo cache do cardápio: pré-carrega o catálogo aqui ("zero fila").
  const { data: raw } = useCatalog();
  const featured = useMemo(() => pickFeatured(deriveCatalog(raw, merch).products, merch.badges), [raw]);

  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (featured.length <= 1) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % featured.length), 4000);
    return () => clearInterval(id);
  }, [featured.length]);

  const item = featured.length ? featured[index % featured.length] : null;
  const badge = item ? badgeFor(item.id, merch.badges) : null;
  const start = () => router.push("/cardapio");

  return (
    <main
      onClick={start}
      className="h-dvh bg-brand-yellow flex flex-col items-center justify-between px-[60px] pt-11 pb-[90px] overflow-hidden cursor-pointer"
    >
      <div className="w-full flex justify-end gap-3.5">
        {LANGS.map((l) => (
          <button
            key={l}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLanguage(l);
            }}
            className={`w-[84px] h-[84px] rounded-full border-[3px] border-ink font-ui font-black text-[26px] uppercase ${
              language === l ? "bg-brand-red text-card" : "bg-card text-ink"
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      <Image
        src="/official-logo.png"
        alt="90's Burgers N' Fries"
        width={940}
        height={146}
        priority
        className="w-[940px] h-auto"
      />

      <div className="flex flex-col items-center gap-7">
        <div className="relative">
        {/* Mascote atrás do card: só a cabeça e a patinha aparecem por cima. */}
        <Mascot pose="acenando" size={337} float className="absolute right-[13px] -top-[190px] z-0" priority />
        <div className="relative z-10">
        <AnimatePresence mode="wait">
          {item ? (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.35 }}
              className="w-[780px] bg-card border-[5px] border-ink rounded-[36px] shadow-hard-lg overflow-hidden"
            >
              <div className="relative h-[560px] border-b-[5px] border-ink">
                <ProductImage src={item.image_url} alt={item.name} category={item.category} sizes="780px" priority />
                {badge && <Badge label={badge} size="lg" className="absolute top-10 left-6" />}
              </div>
              <div className="px-9 py-7 flex items-center justify-between gap-5">
                <div className="min-w-0">
                  <p className="font-ui font-black text-[40px] leading-tight text-ink line-clamp-2">{item.name}</p>
                  <p className="font-ui font-bold text-2xl text-muted">{item.category}</p>
                </div>
                <span className="shrink-0 font-display text-[76px] leading-none tracking-wide text-brand-red">
                  {formatBRL(item.price)}
                </span>
              </div>
            </motion.div>
          ) : (
            <div key="skeleton" className="w-[780px] h-[760px] rounded-[36px] border-[5px] border-ink/20 bg-card/50" />
          )}
        </AnimatePresence>
        </div>
        </div>

        {featured.length > 1 && (
          <div className="flex items-center gap-3">
            {featured.map((p, i) => (
              <span
                key={p.id}
                className={`h-4 rounded-full border-[2.5px] border-ink transition-all ${
                  i === index ? "w-11 bg-brand-red" : "w-4 bg-card"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col items-center gap-6">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            start();
          }}
          className="press bg-brand-red border-[6px] border-ink rounded-[44px] shadow-hard-lg pl-16 pr-10 py-[34px] flex items-center gap-8"
        >
          <span className="font-display text-[84px] leading-none tracking-[0.04em] text-brand-yellow">
            {t.ui.tapToOrder}
          </span>
          <span className="w-[104px] h-[104px] rounded-full bg-brand-yellow border-4 border-ink flex items-center justify-center">
            <ArrowRight size={56} strokeWidth={3} className="text-brand-red" />
          </span>
        </button>
        <p className="font-ui font-extrabold text-[30px] text-ink">{t.ui.idleHint}</p>
      </div>
    </main>
  );
}
