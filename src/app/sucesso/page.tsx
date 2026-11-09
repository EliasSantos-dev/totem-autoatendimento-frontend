"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/lib/cart/CartProvider";
import { fill } from "@/lib/i18n/fill";
import { useI18n } from "@/lib/i18n/i18n";
import { CUSTOMER_NAME_KEY, ORDER_KEY, clearCustomer, readOrder } from "@/lib/session";

const BACK_IN_S = 15;

export default function SuccessScreen() {
  const router = useRouter();
  const { t } = useI18n();
  const { clear } = useCart();
  const [ticket, setTicket] = useState("---");
  const [name, setName] = useState("");
  const [left, setLeft] = useState(BACK_IN_S);

  const finish = useCallback(() => {
    sessionStorage.removeItem(ORDER_KEY);
    clearCustomer();
    clear();
    router.push("/");
  }, [clear, router]);

  useEffect(() => {
    const order = readOrder<{ ticketNumber?: string | number }>();
    if (order?.ticketNumber != null) setTicket(String(order.ticketNumber));
    setName(sessionStorage.getItem(CUSTOMER_NAME_KEY) ?? "");
    clear();
  }, [clear]);

  useEffect(() => {
    const id = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (left <= 0) finish();
  }, [left, finish]);

  return (
    <main className="h-dvh bg-brand-yellow px-[70px] pt-[60px] pb-20 flex flex-col items-center justify-center gap-11 overflow-hidden">
      <motion.span
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 16 }}
        className="w-[190px] h-[190px] rounded-full bg-success border-[5px] border-ink shadow-[8px_8px_0_0_#1a1414] flex items-center justify-center"
      >
        <Check size={120} strokeWidth={3} className="text-card" />
      </motion.span>

      <h1 className="font-display text-[104px] leading-none tracking-wider text-brand-red text-center">{t.ui.confirmed}</h1>

      <div className="relative w-full bg-card border-[6px] border-ink rounded-[48px] shadow-[14px_14px_0_0_#1a1414] px-[60px] pt-11 pb-12 flex flex-col items-center gap-1.5">
        <Image
          src="/mascot.png"
          alt=""
          width={190}
          height={190}
          className="absolute -top-[46px] right-[34px] w-[190px] h-[190px] rounded-full border-[5px] border-ink rotate-[8deg] shadow-hard object-cover"
        />
        <p className="font-ui font-black text-[44px] text-muted">{t.ui.yourNumber}</p>
        <p className="font-display text-[330px] leading-none tracking-[0.02em] text-brand-red">{ticket}</p>
        <span className="w-full h-[3px] rounded bg-ink/15" />
        <p className="font-ui font-extrabold text-[32px] leading-snug text-ink text-center pt-4">
          {name ? fill(t.ui.pickupNamed, { name }) : t.ui.pickup}
        </p>
      </div>

      <div className="flex flex-col items-center gap-[18px]">
        <Button variant="cta" className="px-14 py-[26px] text-[60px]" onClick={finish}>
          {t.ui.newOrder}
        </Button>
        <p className="font-ui font-extrabold text-[26px] text-ink">{fill(t.ui.backIn, { n: Math.max(left, 0) })}</p>
      </div>
    </main>
  );
}
