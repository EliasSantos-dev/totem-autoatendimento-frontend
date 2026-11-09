"use client";

import { TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/lib/i18n/i18n";

export function MenuSkeleton() {
  return (
    <div className="flex-1 flex min-h-0">
      <div className="w-[200px] shrink-0 bg-card border-r-[3px] border-ink" />
      <div className="flex-1 p-8 grid grid-cols-2 gap-6 content-start">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-[400px] rounded-[22px] border-[3px] border-ink/15 bg-card" />
        ))}
      </div>
    </div>
  );
}

export function MenuError({ onRetry }: { onRetry: () => void }) {
  const { t } = useI18n();
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-8 px-16 text-center">
      <TriangleAlert size={120} className="text-brand-red" />
      <p className="font-ui font-black text-[40px] text-ink">{t.ui.menuError}</p>
      <Button variant="cta" className="h-[110px] px-12 text-[52px]" onClick={onRetry}>
        {t.ui.tryAgain}
      </Button>
    </div>
  );
}
