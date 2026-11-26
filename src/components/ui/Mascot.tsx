"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/** Poses oficiais da mascote (recortes em /public/mascote). */
const POSES = {
  acenando: { src: "/mascote/acenando.png", width: 400, height: 475 },
  bandeja: { src: "/mascote/bandeja.png", width: 417, height: 480 },
  apontando: { src: "/mascote/apontando.png", width: 400, height: 475 },
  coracoes: { src: "/mascote/coracoes.png", width: 401, height: 473 },
  chapa: { src: "/mascote/chapa.png", width: 430, height: 494 },
  joinha: { src: "/mascote/joinha.png", width: 398, height: 488 },
} as const;

export type MascotPose = keyof typeof POSES;

interface MascotProps {
  pose: MascotPose;
  /** Largura em px (a altura segue a proporção da pose). */
  size: number;
  /** Flutuação suave contínua. */
  float?: boolean;
  /** Posicionamento/rotação etc. (ex.: "absolute right-6 bottom-0"). */
  className?: string;
  priority?: boolean;
}

/**
 * Mascote da marca: só decoração (alt vazio, aria-hidden, sem eventos de toque),
 * para nunca atrapalhar texto, botões ou o QR.
 */
export function Mascot({ pose, size, float = false, className = "", priority = false }: MascotProps) {
  const p = POSES[pose];
  const height = Math.round((size * p.height) / p.width);
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, y: 16, scale: 0.92 }}
      animate={float ? { opacity: 1, scale: 1, y: [0, -10, 0] } : { opacity: 1, y: 0, scale: 1 }}
      transition={
        float
          ? { opacity: { duration: 0.3 }, scale: { duration: 0.3 }, y: { duration: 3.2, repeat: Infinity, ease: "easeInOut" } }
          : { type: "spring", stiffness: 240, damping: 20 }
      }
      className={`pointer-events-none select-none shrink-0 ${className}`}
      style={{ width: size, height }}
    >
      <Image
        src={p.src}
        alt=""
        width={p.width}
        height={p.height}
        priority={priority}
        draggable={false}
        className="w-full h-full object-contain drop-shadow-[4px_4px_0_rgba(26,20,20,0.25)]"
      />
    </motion.div>
  );
}
