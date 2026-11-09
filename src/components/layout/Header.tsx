"use client";

import Image from "next/image";
import { House } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n";
import type { Language } from "@/lib/i18n/translations";

const LANGS: Language[] = ["pt", "en", "es"];

interface HeaderProps {
  /** Sem `onHome` o botão de início não aparece (ex.: pagamento). */
  onHome?: () => void;
  showLanguages?: boolean;
}

export function Header({ onHome, showLanguages = true }: HeaderProps) {
  const { language, setLanguage } = useI18n();
  return (
    <header className="h-[150px] shrink-0 bg-brand-yellow border-b-4 border-ink px-9 flex items-center justify-between">
      <div className="flex items-center gap-6">
        {onHome && (
          <button
            type="button"
            aria-label="Início"
            onClick={onHome}
            className="press w-[72px] h-[72px] rounded-full bg-card border-[3px] border-ink shadow-hard-xs flex items-center justify-center"
          >
            <House size={36} strokeWidth={2.5} />
          </button>
        )}
        <Image
          src="/official-logo.png"
          alt="90's Burgers N' Fries"
          width={560}
          height={87}
          priority
          className="h-[87px] w-auto"
        />
      </div>
      {showLanguages && (
        <div className="flex gap-2.5">
          {LANGS.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLanguage(l)}
              className={`w-16 h-16 rounded-full border-[2.5px] border-ink font-ui font-black text-xl uppercase ${
                language === l ? "bg-brand-red text-card" : "bg-card text-ink"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
