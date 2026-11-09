"use client";

import { Delete, Space } from "lucide-react";
import { applyKey, type KeyboardKey } from "@/lib/keyboard";
import { Button } from "./Button";

const ALPHA = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ç"],
  ["Z", "X", "C", "V", "B", "N", "M"],
];
const NUMERIC = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "BACKSPACE", "0"];

interface OnScreenKeyboardProps {
  open: boolean;
  mode: "alpha" | "numeric";
  title: string;
  value: string;
  maxLength: number;
  /** formata o valor exibido (ex.: máscara de CPF) */
  display?: (value: string) => string;
  doneLabel: string;
  /** Recebe um atualizador (como o setter do useState) para não perder toques rápidos. */
  onChange: (update: (prev: string) => string) => void;
  onClose: () => void;
}

/** Teclado próprio: o Chrome em --kiosk não garante o teclado touch do Windows. */
export function OnScreenKeyboard({
  open,
  mode,
  title,
  value,
  maxLength,
  display,
  doneLabel,
  onChange,
  onClose,
}: OnScreenKeyboardProps) {
  if (!open) return null;
  const press = (key: KeyboardKey) => onChange((prev) => applyKey(prev, key, maxLength));
  const keyCls =
    "press bg-card border-[2.5px] border-ink rounded-2xl font-ui font-black text-ink flex items-center justify-center";

  return (
    <div className="fixed inset-0 z-[55] bg-ink/60 flex items-end" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full bg-paper border-t-4 border-ink rounded-t-[40px] px-10 pt-8 pb-10 flex flex-col gap-6"
      >
        <p className="font-ui font-extrabold text-xl text-muted">{title}</p>
        <div className="h-24 bg-card border-[3px] border-ink rounded-2xl px-6 flex items-center gap-1 font-ui font-black text-[44px] text-ink">
          <span className="truncate">{display ? display(value) : value}</span>
          <span className="shrink-0 w-1 h-12 bg-brand-red" />
        </div>

        {mode === "alpha" ? (
          <div className="flex flex-col gap-3">
            {ALPHA.map((row) => (
              <div key={row.join("")} className="flex gap-3 justify-center">
                {row.map((k) => (
                  <button key={k} type="button" onClick={() => press(k)} className={`${keyCls} w-[88px] h-[88px] text-[32px]`}>
                    {k}
                  </button>
                ))}
              </div>
            ))}
            <div className="flex gap-3 justify-center">
              <button type="button" aria-label="Espaço" onClick={() => press("SPACE")} className={`${keyCls} w-[560px] h-[88px]`}>
                <Space size={40} />
              </button>
              <button type="button" aria-label="Apagar" onClick={() => press("BACKSPACE")} className={`${keyCls} w-[180px] h-[88px]`}>
                <Delete size={40} />
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-3 w-[600px] self-center">
            {NUMERIC.map((k) => (
              <button
                key={k}
                type="button"
                aria-label={k === "BACKSPACE" ? "Apagar" : k}
                onClick={() => press(k)}
                className={`${keyCls} h-[100px] text-[44px]`}
              >
                {k === "BACKSPACE" ? <Delete size={44} /> : k}
              </button>
            ))}
          </div>
        )}

        <Button variant="cta" className="h-[104px] text-[52px]" onClick={onClose}>
          {doneLabel}
        </Button>
      </div>
    </div>
  );
}
