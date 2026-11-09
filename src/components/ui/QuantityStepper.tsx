import { Minus, Plus } from "lucide-react";

interface QuantityStepperProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  size?: number;
}

export function QuantityStepper({ value, onChange, min = 0, max = 99, size = 58 }: QuantityStepperProps) {
  const btn =
    "press rounded-full border-[2.5px] border-ink flex items-center justify-center disabled:opacity-35";
  return (
    <div className="flex items-center gap-3 shrink-0">
      <button
        type="button"
        aria-label="Diminuir"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className={`${btn} bg-card`}
        style={{ width: size, height: size }}
      >
        <Minus size={Math.round(size / 2)} strokeWidth={3} />
      </button>
      <span
        className="font-display text-ink text-center leading-none"
        style={{ fontSize: Math.round(size * 0.7), width: Math.round(size * 0.6) }}
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="Aumentar"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className={`${btn} bg-brand-yellow`}
        style={{ width: size, height: size }}
      >
        <Plus size={Math.round(size / 2)} strokeWidth={3} />
      </button>
    </div>
  );
}
