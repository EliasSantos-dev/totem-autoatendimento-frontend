export type KeyboardKey = string;

/** Aplica uma tecla do teclado on-screen ao valor atual. */
export function applyKey(value: string, key: KeyboardKey, maxLength: number): string {
  if (key === "BACKSPACE") return value.slice(0, -1);
  const ch = key === "SPACE" ? " " : key;
  if (value.length >= maxLength) return value;
  if (ch === " " && (value.length === 0 || value.endsWith(" "))) return value;
  return value + ch;
}
