"use client";

import type { LucideIcon } from "lucide-react";

interface IdentityFieldProps {
  label: string;
  value: string;
  placeholder: string;
  icon: LucideIcon;
  note?: string;
  onClick: () => void;
}

/** Campo tocável (nome / CPF) que abre o teclado on-screen. */
export function IdentityField({ label, value, placeholder, icon: Icon, note, onClick }: IdentityFieldProps) {
  const filled = value.length > 0;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 min-w-0 text-left rounded-[18px] bg-card px-[18px] py-3.5 flex flex-col gap-1.5 border-ink ${
        filled ? "border-[2.5px]" : "border-[1.5px]"
      }`}
    >
      <span className="font-ui font-extrabold text-[17px] text-muted">{label}</span>
      <span className="flex items-center gap-2.5 min-w-0">
        <Icon size={26} className={`shrink-0 ${filled ? "text-ink" : "text-muted"}`} />
        <span
          className={`truncate font-ui ${filled ? "font-black text-[26px] text-ink" : "font-bold text-[21px] text-muted"}`}
        >
          {filled ? value : placeholder}
        </span>
      </span>
      {note && <span className="font-ui font-bold text-[15px] text-brand-red">{note}</span>}
    </button>
  );
}
