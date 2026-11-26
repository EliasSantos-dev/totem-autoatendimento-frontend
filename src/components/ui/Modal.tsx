"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";

/** Diálogo central amarelo (aviso de inatividade, confirmação, chamar atendente). */
export function Modal({
  open,
  children,
  mascot,
}: {
  open: boolean;
  children: React.ReactNode;
  /** Decoração atrás da caixa (ex.: mascote espiando por cima). */
  mascot?: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-ink/80 flex items-center justify-center p-[100px]"
        >
          <motion.div
            initial={{ scale: 0.92, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="relative w-[880px]"
          >
            {mascot}
            <div className="relative z-10 bg-brand-yellow border-[6px] border-ink rounded-[48px] shadow-[16px_16px_0_0_#1a1414] px-[60px] pt-14 pb-[52px] flex flex-col items-center gap-[30px] text-center">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
