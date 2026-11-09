"use client";

import Image from "next/image";
import { useState } from "react";
import { categoryIcon } from "@/lib/catalog/categoryIcon";

interface ProductImageProps {
  src?: string;
  alt: string;
  category: string;
  sizes: string;
  priority?: boolean;
  iconSize?: number;
}

/**
 * Foto do produto preenchendo o pai (o pai precisa ser `relative` com tamanho).
 * Sem foto ou erro de carregamento → ícone da categoria sobre amarelo.
 */
export function ProductImage({ src, alt, category, sizes, priority = false, iconSize = 96 }: ProductImageProps) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    const Icon = categoryIcon(category);
    return (
      <div className="absolute inset-0 bg-brand-yellow flex items-center justify-center">
        <Icon size={iconSize} strokeWidth={2.2} className="text-brand-red" />
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className="object-cover"
      onError={() => setFailed(true)}
    />
  );
}
