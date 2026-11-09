export const onlyDigits = (s: string) => s.replace(/\D/g, "");

/** 12345678901 → 123.456.789-01 (aceita parcial). */
export function maskCpf(value: string): string {
  const d = onlyDigits(value).slice(0, 11);
  const head = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 9)]
    .filter(Boolean)
    .join(".");
  return d.length > 9 ? `${head}-${d.slice(9)}` : head;
}

export const isCpfComplete = (value: string) => onlyDigits(value).length === 11;
