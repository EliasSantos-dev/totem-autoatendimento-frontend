import type { Product } from "./types";

export interface SectionLayout {
  /** produtos com foto em grade de 2 (sempre em número par) */
  cards: Product[];
  /** última foto quando a quantidade é ímpar → card largo */
  wide: Product | null;
  /** produtos sem foto → linhas compactas */
  rows: Product[];
}

export function layoutSection(products: Product[]): SectionLayout {
  const withPhoto = products.filter((p) => !!p.image_url);
  const rows = products.filter((p) => !p.image_url);
  const odd = withPhoto.length % 2 === 1;
  return {
    cards: odd ? withPhoto.slice(0, -1) : withPhoto,
    wide: odd ? withPhoto[withPhoto.length - 1] : null,
    rows,
  };
}
