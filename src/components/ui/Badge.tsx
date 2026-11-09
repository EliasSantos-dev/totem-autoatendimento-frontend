import type { BadgeLabel } from "@/config/merch";

const SIZES = {
  md: "px-4 py-1 text-2xl border-[2.5px]",
  lg: "px-6 py-2.5 text-[38px] border-[3.5px]",
} as const;

interface BadgeProps {
  label: BadgeLabel;
  size?: keyof typeof SIZES;
  className?: string;
}

/** Selo amarelo levemente rotacionado ("MAIS PEDIDO", "NOVO", "COMBO"). */
export function Badge({ label, size = "md", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-block -rotate-[4deg] bg-brand-yellow border-ink rounded-full font-display tracking-wide text-ink shadow-hard-xs ${SIZES[size]} ${className}`}
    >
      {label}
    </span>
  );
}
