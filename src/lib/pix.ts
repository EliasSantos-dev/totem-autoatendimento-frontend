export interface PixData {
  payload?: string;
  /** QR em base64 gerado pelo backend (com ou sem prefixo data:). */
  encodedImage?: string;
}

/**
 * Prefere o QR base64 do backend (não vaza o payload PIX pra terceiros);
 * só usa o gerador externo se o backend não mandou a imagem.
 */
export function qrSource(pix: PixData | undefined): string | null {
  const encoded = pix?.encodedImage;
  if (encoded) {
    return encoded.startsWith("data:")
      ? encoded
      : `data:image/png;base64,${encoded}`;
  }
  const payload = pix?.payload;
  return payload
    ? `https://api.qrserver.com/v1/create-qr-code/?size=540x540&data=${encodeURIComponent(payload)}`
    : null;
}
