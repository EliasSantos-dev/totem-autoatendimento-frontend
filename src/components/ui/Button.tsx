import React from "react";

const VARIANTS = {
  /** CTA-herói: vermelho, Bangers amarelo, sombra dura */
  cta: "bg-brand-red text-brand-yellow font-display tracking-wider border-4 border-ink rounded-[30px] shadow-hard disabled:bg-muted disabled:text-card disabled:shadow-none",
  /** Ação secundária: branco, contorno tinta */
  secondary: "bg-card text-ink font-ui font-black border-[2.5px] border-ink rounded-3xl",
  /** Igual ao secundário, em pílula */
  pill: "bg-card text-ink font-ui font-black border-[2.5px] border-ink rounded-full",
} as const;

export type ButtonVariant = keyof typeof VARIANTS;

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

/** Tamanho/padding/fonte vêm do `className`; o variant só define cor, forma e família. */
export function Button({ variant = "cta", className = "", type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`press inline-flex items-center justify-center gap-3 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
