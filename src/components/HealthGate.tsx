"use client";

import React, { useEffect, useState } from "react";
import { Check, LoaderCircle, TriangleAlert, X } from "lucide-react";
import { BACKEND_URL } from "@/lib/api";
import { Mascot } from "@/components/ui/Mascot";

interface HealthCheck {
  key: string;
  label: string;
  ok: boolean;
  critical: boolean;
  detail?: string;
}
interface HealthReport {
  ok: boolean;
  checks: HealthCheck[];
  checkedAt: string;
}

type Status = "loading" | "ok" | "down" | "unreachable";

/**
 * Porteiro do totem: só libera o app quando o backend reporta os serviços
 * CRÍTICOS no ar (Mongo, Saipos, AbacatePay). Enquanto isso mostra um
 * diagnóstico para o operador e re-tenta a cada 5s.
 */
export function HealthGate({ children }: { children: React.ReactNode }) {
  const [report, setReport] = useState<HealthReport | null>(null);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    let active = true;
    const poll = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/health`, { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: HealthReport = await res.json();
        if (!active) return;
        setReport(data);
        setStatus(data.ok ? "ok" : "down");
      } catch {
        if (!active) return;
        setReport(null);
        setStatus("unreachable");
      }
    };
    poll();
    const id = setInterval(poll, 5000);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, []);

  if (status === "ok") return <>{children}</>;
  return <DiagnosticScreen status={status} report={report} />;
}

function DiagnosticScreen({ status, report }: { status: Status; report: HealthReport | null }) {
  const title =
    status === "loading"
      ? "INICIANDO O TOTEM..."
      : status === "unreachable"
        ? "CONECTANDO AO SISTEMA..."
        : "ESTAMOS QUASE LÁ!";

  return (
    <main className="min-h-dvh bg-brand-yellow flex flex-col items-center justify-center gap-6 p-10">
      {/* Mascote na chapa: "o totem está esquentando". */}
      <Mascot pose="chapa" size={300} float priority />
      <div className="w-full max-w-[880px] bg-card border-[5px] border-ink rounded-[40px] shadow-hard-lg overflow-hidden">
        <div className="bg-brand-red border-b-[5px] border-ink px-10 py-7 flex items-center gap-5">
          <LoaderCircle size={48} strokeWidth={3} className="text-brand-yellow animate-spin" />
          <h1 className="font-display text-[56px] leading-none tracking-wide text-brand-yellow">{title}</h1>
        </div>

        <div className="p-10 flex flex-col gap-4">
          {status === "unreachable" ? (
            <div className="flex flex-col items-center text-center gap-4 py-6">
              <TriangleAlert size={80} strokeWidth={2.5} className="text-brand-red" />
              <p className="font-ui font-black text-[30px] text-ink">O servidor do totem não respondeu.</p>
              <p className="font-ui font-bold text-[22px] text-muted">
                Verifique se o backend está rodando (PM2) e se o MongoDB está ativo.
              </p>
            </div>
          ) : (
            <>
              <p className="font-ui font-bold text-[22px] text-muted text-center mb-2">
                Verificando os sistemas do totem antes de abrir:
              </p>
              {(report?.checks ?? []).map((c) => (
                <div
                  key={c.key}
                  className={`flex items-center gap-4 p-4 rounded-2xl border-[3px] ${
                    c.ok
                      ? "border-success bg-success/10"
                      : c.critical
                        ? "border-brand-red bg-brand-red/10"
                        : "border-ink bg-brand-yellow/40"
                  }`}
                >
                  <span
                    className={`shrink-0 w-12 h-12 rounded-full border-[2.5px] border-ink flex items-center justify-center ${
                      c.ok ? "bg-success" : c.critical ? "bg-brand-red" : "bg-brand-yellow"
                    }`}
                  >
                    {c.ok ? (
                      <Check size={26} strokeWidth={3} className="text-card" />
                    ) : (
                      <X size={26} strokeWidth={3} className={c.critical ? "text-card" : "text-ink"} />
                    )}
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-ui font-black text-[26px] text-ink">
                      {c.label}
                      {!c.critical && <span className="ml-2 font-bold text-base text-muted">(opcional)</span>}
                    </span>
                    {!c.ok && c.detail && <span className="font-ui font-bold text-lg text-muted">{c.detail}</span>}
                  </div>
                </div>
              ))}
            </>
          )}

          <p className="font-ui font-bold text-lg text-muted text-center mt-2">
            Tentando novamente a cada 5 segundos.
          </p>
        </div>
      </div>
    </main>
  );
}
