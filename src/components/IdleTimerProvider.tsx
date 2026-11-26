"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Mascot } from "@/components/ui/Mascot";
import { Modal } from "@/components/ui/Modal";
import { useCart } from "@/lib/cart/CartProvider";
import { useI18n } from "@/lib/i18n/i18n";

// 2 min parado dispara o aviso; no pagamento 5 min (cliente está no celular pagando).
const IDLE_TIMEOUT_MS = 120000;
const PAYMENT_IDLE_TIMEOUT_MS = 300000;
const COUNTDOWN_S = 10;
const R = 112;
const C = 2 * Math.PI * R;
const EVENTS = ["mousedown", "mousemove", "keydown", "scroll", "touchstart"] as const;

export function IdleTimerProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { clear } = useCart();
  const { t, setLanguage } = useI18n();
  const [showWarning, setShowWarning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(COUNTDOWN_S);
  const idleRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopCountdown = () => {
    if (countdownRef.current) clearInterval(countdownRef.current);
    countdownRef.current = null;
  };

  const resetTotem = useCallback(() => {
    stopCountdown();
    sessionStorage.clear();
    clear();
    setLanguage("pt");
    setShowWarning(false);
    router.push("/");
  }, [clear, router, setLanguage]);

  const startCountdown = useCallback(() => {
    setShowWarning(true);
    setTimeLeft(COUNTDOWN_S);
    stopCountdown();
    countdownRef.current = setInterval(() => setTimeLeft((s) => Math.max(0, s - 1)), 1000);
  }, []);

  useEffect(() => {
    if (showWarning && timeLeft === 0) resetTotem();
  }, [showWarning, timeLeft, resetTotem]);

  const resetIdleTimer = useCallback(() => {
    stopCountdown();
    setShowWarning(false);
    if (idleRef.current) clearTimeout(idleRef.current);
    // Sem timer na atração e no Pronto (que já volta sozinho).
    if (pathname === "/" || pathname === "/sucesso") return;
    const timeout = pathname === "/pagamento" ? PAYMENT_IDLE_TIMEOUT_MS : IDLE_TIMEOUT_MS;
    idleRef.current = setTimeout(startCountdown, timeout);
  }, [pathname, startCountdown]);

  useEffect(() => {
    resetIdleTimer();
    const handler = (e: Event) => {
      // Toques dentro do próprio aviso são tratados pelos botões dele.
      const target = e.target;
      if (target instanceof Element && target.closest("[data-idle-warning]")) return;
      resetIdleTimer();
    };
    // capture: pega também o scroll de contêineres internos (o cardápio rola numa div).
    EVENTS.forEach((ev) => document.addEventListener(ev, handler, { capture: true, passive: true }));
    return () => {
      EVENTS.forEach((ev) => document.removeEventListener(ev, handler, { capture: true }));
      if (idleRef.current) clearTimeout(idleRef.current);
      stopCountdown();
    };
  }, [resetIdleTimer]);

  return (
    <>
      {children}
      <Modal
        open={showWarning}
        mascot={<Mascot pose="coracoes" size={280} className="absolute right-[80px] -top-[250px] z-0" />}
      >
        <div data-idle-warning className="contents">
          <h2 className="font-display text-[112px] leading-none tracking-wide text-brand-red">{t.ui.stillThere}</h2>
          <div className="relative w-[260px] h-[260px]">
            <svg width="260" height="260" viewBox="0 0 260 260" className="-rotate-90">
              <circle cx="130" cy="130" r={R} fill="none" stroke="rgba(26,20,20,0.15)" strokeWidth="24" />
              <circle
                cx="130"
                cy="130"
                r={R}
                fill="none"
                stroke="#b92526"
                strokeWidth="24"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - timeLeft / COUNTDOWN_S)}
                style={{ transition: "stroke-dashoffset 1s linear" }}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center font-display text-[160px] leading-none text-ink">
              {timeLeft}
            </span>
          </div>
          <p className="font-ui font-extrabold text-[32px] leading-snug text-ink">{t.ui.idleMsg}</p>
          <Button variant="cta" className="w-full h-[116px] text-[56px]" onClick={resetIdleTimer}>
            {t.ui.continueOrder}
          </Button>
          <Button variant="secondary" className="w-full h-[84px] text-[26px]" onClick={resetTotem}>
            <RotateCcw size={30} />
            {t.ui.restart}
          </Button>
        </div>
      </Modal>
    </>
  );
}
