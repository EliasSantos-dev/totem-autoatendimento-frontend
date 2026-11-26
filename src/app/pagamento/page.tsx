"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BellRing, CircleCheck, LoaderCircle, ScanLine, Smartphone, WifiOff, X } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { StepHeader } from "@/components/layout/StepHeader";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { BACKEND_URL } from "@/lib/api";
import { formatBRL } from "@/lib/format";
import { useI18n } from "@/lib/i18n/i18n";
import { Mascot } from "@/components/ui/Mascot";
import { qrSource, type PixData } from "@/lib/pix";
import { ORDER_KEY, clearCustomer, readOrder } from "@/lib/session";

interface StoredOrder {
  orderId?: string;
  ticketNumber?: string | number;
  total?: number;
  pix?: PixData;
}

export default function PaymentScreen() {
  const router = useRouter();
  const { t } = useI18n();
  const [order, setOrder] = useState<StoredOrder | null>(null);
  const [failures, setFailures] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [staffOpen, setStaffOpen] = useState(false);

  useEffect(() => {
    const stored = readOrder<StoredOrder>();
    if (!stored?.orderId) {
      router.replace("/");
      return;
    }
    setOrder(stored);
  }, [router]);

  // Polling de status a cada 5s (o webhook confirma no backend).
  useEffect(() => {
    const orderId = order?.orderId;
    if (!orderId) return;
    let stopped = false;
    const id = setInterval(async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/orders/${orderId}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (stopped) return;
        setFailures(0);
        if (data?.status === "PAID") {
          stopped = true;
          clearInterval(id);
          sessionStorage.setItem(ORDER_KEY, JSON.stringify({ ...data, total: order.total }));
          router.push("/sucesso");
        }
      } catch {
        if (!stopped) setFailures((f) => f + 1);
      }
    }, 5000);
    return () => {
      stopped = true;
      clearInterval(id);
    };
  }, [order, router, attempt]);

  const cancel = () => {
    sessionStorage.removeItem(ORDER_KEY);
    clearCustomer();
    router.push("/");
  };
  const retry = () => {
    setFailures(0);
    setAttempt((a) => a + 1);
  };

  const qr = qrSource(order?.pix);
  const unstable = failures >= 3;
  const howTo = [
    { Icon: Smartphone, text: t.ui.payStep1 },
    { Icon: ScanLine, text: t.ui.payStep2 },
    { Icon: CircleCheck, text: t.ui.payStep3 },
  ];

  return (
    <main className="h-dvh flex flex-col bg-paper overflow-hidden">
      <Header showLanguages={false} />
      <StepHeader active={1} />

      <div className="flex-1 min-h-0 px-[60px] pt-10 pb-[50px] flex flex-col items-center justify-between">
        <h1 className="font-display text-[108px] leading-none tracking-wider text-brand-red">{t.ui.payTitle}</h1>

        {order?.total != null && (
          <div className="flex items-end gap-4">
            <span className="font-ui font-extrabold text-[32px] text-muted">{t.ui.total}</span>
            <span className="font-display text-[84px] leading-none tracking-wide text-ink">{formatBRL(order.total)}</span>
          </div>
        )}

        <div className="bg-card border-[5px] border-ink rounded-[44px] shadow-hard-lg p-9">
          <div className="w-[540px] h-[540px] rounded-2xl border-[3px] border-ink flex items-center justify-center overflow-hidden">
            {unstable ? (
              <div className="flex flex-col items-center gap-5 text-center px-10">
                <WifiOff size={96} className="text-brand-red" />
                <p className="font-ui font-black text-[34px] text-ink">{t.ui.unstable}</p>
                <Button variant="cta" className="h-[96px] px-10 text-[44px]" onClick={retry}>
                  {t.ui.tryAgain}
                </Button>
              </div>
            ) : qr ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={qr} alt="QR Code PIX" className="w-full h-full object-contain" />
            ) : (
              <p className="font-ui font-black text-3xl text-muted">{t.ui.generatingQr}</p>
            )}
          </div>
        </div>

        <div className="relative rounded-full bg-card border-[2.5px] border-ink px-[30px] py-[18px] flex items-center gap-3.5">
          <LoaderCircle size={36} strokeWidth={2.5} className="text-brand-red animate-spin" />
          <span className="font-ui font-black text-[26px] text-ink">{t.ui.waiting}</span>
          {/* Mascote já esquentando a chapa enquanto o PIX não cai. */}
          <Mascot pose="chapa" size={190} className="absolute left-full -ml-2 -top-[110px]" />
        </div>

        <div className="w-full grid grid-cols-3 gap-4">
          {howTo.map(({ Icon, text }, i) => (
            <div key={text} className="flex flex-col items-center gap-2.5 px-3 py-[18px] text-center">
              <span className="w-[76px] h-[76px] rounded-full bg-brand-yellow border-[2.5px] border-ink flex items-center justify-center">
                <Icon size={38} />
              </span>
              <span className="font-ui font-extrabold text-[23px] text-ink">
                {i + 1}. {text}
              </span>
            </div>
          ))}
        </div>

        <div className="w-full grid grid-cols-2 gap-[18px]">
          <Button variant="secondary" className="h-[92px] text-[26px]" onClick={cancel}>
            <X size={32} />
            {t.ui.cancelOrder}
          </Button>
          <Button variant="secondary" className="h-[92px] text-[26px]" onClick={() => setStaffOpen(true)}>
            <BellRing size={32} />
            {t.ui.callStaff}
          </Button>
        </div>
      </div>

      <Modal open={staffOpen}>
        <BellRing size={96} className="text-brand-red" />
        <p className="font-ui font-extrabold text-[34px] leading-snug text-ink">{t.ui.callStaffMsg}</p>
        <Button variant="cta" className="w-full h-[110px] text-[52px]" onClick={() => setStaffOpen(false)}>
          {t.ui.ok}
        </Button>
      </Modal>
    </main>
  );
}
