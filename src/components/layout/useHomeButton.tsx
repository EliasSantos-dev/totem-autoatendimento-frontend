"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useCart } from "@/lib/cart/CartProvider";
import { useI18n } from "@/lib/i18n/i18n";
import { clearCustomer } from "@/lib/session";

export function useHomeButton() {
  const router = useRouter();
  const { t } = useI18n();
  const { items, clear } = useCart();
  const [open, setOpen] = useState(false);

  const goHome = () => {
    setOpen(false);
    clear();
    clearCustomer();
    router.push("/");
  };
  const onHome = () => (items.length > 0 ? setOpen(true) : goHome());

  const dialog = (
    <Modal open={open}>
      <h2 className="font-display text-[96px] leading-none tracking-wide text-brand-red">{t.ui.leaveTitle}</h2>
      <p className="font-ui font-extrabold text-[32px] leading-snug text-ink">{t.ui.leaveMsg}</p>
      <Button variant="cta" className="w-full h-[116px] text-[56px]" onClick={goHome}>
        {t.ui.leaveYes}
      </Button>
      <Button variant="secondary" className="w-full h-[84px] text-[26px]" onClick={() => setOpen(false)}>
        {t.ui.leaveNo}
      </Button>
    </Modal>
  );

  return { onHome, dialog };
}
