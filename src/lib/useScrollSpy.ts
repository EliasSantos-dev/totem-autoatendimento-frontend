"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Id da seção ativa dentro do contêiner rolável: a mais alta que cruza a faixa
 * superior (30%) da área visível. Chegando ao fim da lista, ativa a última
 * (seções curtas no fim nunca alcançariam o topo).
 * `ids` precisa ser memoizado pelo chamador.
 */
export function useScrollSpy(ids: string[], rootRef: RefObject<HTMLElement | null>): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || ids.length === 0) return;
    setActive((cur) => cur ?? ids[0]);

    const visible = new Set<string>();
    const pick = () => {
      if (root.scrollTop + root.clientHeight >= root.scrollHeight - 4) {
        setActive(ids[ids.length - 1]);
        return;
      }
      const first = ids.find((id) => visible.has(id));
      if (first) setActive(first);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        pick();
      },
      { root, rootMargin: "0px 0px -70% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    root.addEventListener("scroll", pick, { passive: true });
    return () => {
      observer.disconnect();
      root.removeEventListener("scroll", pick);
    };
  }, [ids, rootRef]);

  return active;
}
