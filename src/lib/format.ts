const brl = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** R$ 24,99 */
export function formatBRL(value: number): string {
  return `R$ ${brl.format(value)}`;
}

/** + R$ 6,00 (preço de adicional) */
export function formatAddonPrice(value: number): string {
  return `+ ${formatBRL(value)}`;
}
