"use client";

import { useEffect, useRef } from "react";
import { categoryIcon } from "@/lib/catalog/categoryIcon";
import type { Category } from "@/lib/catalog/types";

interface CategoryRailProps {
  categories: Category[];
  activeId: string | null;
  idOf: (index: number) => string;
  onSelect: (index: number) => void;
}

export function CategoryRail({ categories, activeId, idOf, onSelect }: CategoryRailProps) {
  const activeRef = useRef<HTMLButtonElement>(null);

  // Mantém o item ativo visível no rail enquanto a lista rola.
  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [activeId]);

  return (
    <nav className="w-[200px] shrink-0 bg-card border-r-[3px] border-ink overflow-y-auto px-3.5 py-4 flex flex-col gap-1">
      {categories.map((c, i) => {
        const on = idOf(i) === activeId;
        const Icon = categoryIcon(c.name);
        return (
          <button
            key={c.name}
            ref={on ? activeRef : undefined}
            type="button"
            onClick={() => onSelect(i)}
            className={`shrink-0 rounded-[18px] px-2 py-4 flex flex-col items-center gap-1.5 border-[3px] ${
              on ? "bg-brand-red border-ink shadow-hard-sm" : "border-transparent"
            }`}
          >
            <Icon size={40} strokeWidth={2.2} className={on ? "text-brand-yellow" : "text-ink"} />
            <span className={`font-ui font-extrabold text-lg leading-tight text-center ${on ? "text-card" : "text-ink"}`}>
              {c.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
