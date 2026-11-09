import React from "react";
import { Plus } from "lucide-react";

interface AddButtonProps {
  label: string;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  size?: number;
}

/** Botão redondo "+" (adição rápida). */
export function AddButton({ label, onClick, size = 68 }: AddButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      style={{ width: size, height: size }}
      className="press shrink-0 rounded-full bg-brand-red border-[3px] border-ink shadow-hard-xs flex items-center justify-center"
    >
      <Plus size={Math.round(size * 0.55)} strokeWidth={3} className="text-brand-yellow" />
    </button>
  );
}
