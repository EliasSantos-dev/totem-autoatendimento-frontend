"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, QrCode, ReceiptText, ShoppingBag, User } from "lucide-react";
import { CartLine } from "@/components/cart/CartLine";
import { IdentityField } from "@/components/cart/IdentityField";
import { SuggestionStrip } from "@/components/cart/SuggestionStrip";
import { Header } from "@/components/layout/Header";
import { StepHeader } from "@/components/layout/StepHeader";
import { useHomeButton } from "@/components/layout/useHomeButton";
import { ProductSheet } from "@/components/product/ProductSheet";
import { Button } from "@/components/ui/Button";
import { OnScreenKeyboard } from "@/components/ui/OnScreenKeyboard";
import { merch } from "@/config/merch";
import { BACKEND_URL } from "@/lib/api";
import { toCheckoutItems } from "@/lib/cart/cart";
import { useCart } from "@/lib/cart/CartProvider";
import { deriveCatalog } from "@/lib/catalog/derive";
import { pickSuggestions, pickUpgrade } from "@/lib/catalog/merchandising";
import { buildGroups, hasRequired } from "@/lib/catalog/selection";
import type { Product } from "@/lib/catalog/types";
import { useCatalog } from "@/lib/catalog/useCatalog";
import { isCpfComplete, maskCpf } from "@/lib/cpf";
import { formatBRL } from "@/lib/format";
import { fill } from "@/lib/i18n/fill";
import { useI18n } from "@/lib/i18n/i18n";
import { Mascot } from "@/components/ui/Mascot";
import { CUSTOMER_CPF_KEY, CUSTOMER_NAME_KEY, ORDER_KEY } from "@/lib/session";

export default function CheckoutScreen() {
  const router = useRouter();
  const { t } = useI18n();
  const cart = useCart();
  const { onHome, dialog } = useHomeButton();
  const { data: raw } = useCatalog();
  const catalog = useMemo(() => deriveCatalog(raw, merch), [raw]);

  const [name, setName] = useState("");
  const [cpf, setCpf] = useState("");
  const [keyboard, setKeyboard] = useState<"name" | "cpf" | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const [sheetProduct, setSheetProduct] = useState<Product | null>(null);

  // Nome/CPF sobrevivem a ir e voltar do cardápio (e o nome aparece na tela Pronto).
  useEffect(() => {
    setName(sessionStorage.getItem(CUSTOMER_NAME_KEY) ?? "");
    setCpf(sessionStorage.getItem(CUSTOMER_CPF_KEY) ?? "");
  }, []);
  useEffect(() => {
    if (name) sessionStorage.setItem(CUSTOMER_NAME_KEY, name);
    else sessionStorage.removeItem(CUSTOMER_NAME_KEY);
  }, [name]);
  useEffect(() => {
    if (cpf) sessionStorage.setItem(CUSTOMER_CPF_KEY, cpf);
    else sessionStorage.removeItem(CUSTOMER_CPF_KEY);
  }, [cpf]);

  const suggestions = useMemo(
    () => pickSuggestions(catalog.products, merch.suggestions, cart.items.map((i) => i.id), 4),
    [catalog.products, cart.items],
  );
  const groupsOf = (p: Product) => buildGroups(p.id, catalog.addons);
  const addSuggestion = (p: Product) =>
    hasRequired(groupsOf(p)) ? setSheetProduct(p) : cart.add(p, 1, []);

  const pay = async () => {
    if (cart.items.length === 0 || sending) return;
    setSending(true);
    setError(false);
    try {
      const res = await fetch(`${BACKEND_URL}/orders/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name.trim() || "Cliente Totem",
          customerCpf: isCpfComplete(cpf) ? cpf : "00000000000",
          items: toCheckoutItems(cart.items),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      sessionStorage.setItem(ORDER_KEY, JSON.stringify({ ...data, total: cart.total }));
      cart.clear();
      router.push("/pagamento");
    } catch {
      setSending(false);
      setError(true);
    }
  };

  // `sending` evita piscar o estado vazio entre limpar o carrinho e navegar.
  if (cart.items.length === 0 && !sending) {
    return (
      <main className="h-dvh flex flex-col bg-paper overflow-hidden">
        <Header onHome={onHome} />
        <div className="flex-1 flex flex-col items-center justify-center gap-8 px-16 text-center">
          <ShoppingBag size={140} strokeWidth={2} className="text-brand-red" />
          <h1 className="font-display text-[80px] leading-none tracking-wide text-brand-red">{t.ui.emptyCart}</h1>
          <Button variant="cta" className="h-[110px] px-12 text-[52px]" onClick={() => router.push("/cardapio")}>
            {t.ui.seeMenu}
          </Button>
        </div>
        {dialog}
      </main>
    );
  }

  const sheetGroups = sheetProduct ? groupsOf(sheetProduct) : [];
  const countLabel = cart.count === 1 ? t.ui.itemOne : fill(t.ui.itemMany, { n: cart.count });

  return (
    <main className="h-dvh flex flex-col bg-paper overflow-hidden">
      <Header onHome={onHome} />
      <StepHeader active={0} />

      <div className="flex-1 min-h-0 overflow-y-auto px-10 pt-[30px] pb-6 flex flex-col gap-[26px]">
        <div className="flex items-center justify-between gap-4">
          <h1 className="font-display text-[72px] leading-none tracking-wide text-brand-red">{t.ui.yourOrderTitle}</h1>
          <Button variant="pill" className="px-[22px] py-3.5 text-[22px]" onClick={() => router.push("/cardapio")}>
            <Plus size={26} strokeWidth={3} />
            {t.ui.addMore}
          </Button>
        </div>

        <div className="flex flex-col gap-3.5">
          {cart.items.map((item) => (
            <CartLine
              key={item.cartItemId}
              item={item}
              onQty={(q) => cart.setQty(item.cartItemId, q)}
              onRemove={() => cart.remove(item.cartItemId)}
            />
          ))}
        </div>

        <SuggestionStrip products={suggestions} onAdd={addSuggestion} />

        <div className="flex gap-3.5">
          <IdentityField
            label={t.ui.nameLabel}
            value={name}
            placeholder={t.ui.tapToType}
            icon={User}
            onClick={() => setKeyboard("name")}
          />
          <IdentityField
            label={t.ui.cpfLabel}
            value={cpf ? maskCpf(cpf) : ""}
            placeholder={t.ui.tapToType}
            icon={ReceiptText}
            note={cpf && !isCpfComplete(cpf) ? t.ui.cpfInvalid : undefined}
            onClick={() => setKeyboard("cpf")}
          />
        </div>

        {/* Fim da lista: mascote com a bandeja chamando pro pagamento (rola junto). */}
        <div className="flex items-end justify-end gap-6 pt-4">
          <div className="mb-24 max-w-[420px] bg-card border-[5px] border-ink rounded-[36px] shadow-hard px-7 py-5">
            <p className="font-display text-[44px] leading-[1.05] tracking-wide text-brand-red">{t.ui.cartBubble}</p>
          </div>
          <Mascot pose="bandeja" size={295} />
        </div>
      </div>

      <div className="shrink-0 bg-ink px-10 pt-6 pb-[30px] flex flex-col gap-3">
        {error && <p className="font-ui font-black text-[22px] text-brand-yellow text-center">{t.ui.checkoutError}</p>}
        <div className="flex items-center gap-7">
          <div className="flex flex-col">
            <span className="font-ui font-bold text-[22px] text-card/70">
              {t.ui.total} · {countLabel}
            </span>
            <span className="font-display text-[76px] leading-none tracking-wide text-brand-yellow">
              {formatBRL(cart.total)}
            </span>
          </div>
          <button
            type="button"
            disabled={sending}
            onClick={pay}
            className="press flex-1 h-[124px] rounded-[30px] bg-brand-red border-4 border-brand-yellow flex items-center justify-center gap-[18px] disabled:opacity-70"
          >
            <QrCode size={52} className="text-brand-yellow" />
            <span className="font-display text-[58px] leading-none tracking-wider text-brand-yellow">
              {sending ? t.ui.generatingPix : t.ui.payWithPix}
            </span>
          </button>
        </div>
      </div>

      <OnScreenKeyboard
        open={keyboard === "name"}
        mode="alpha"
        title={t.ui.nameLabel}
        value={name}
        maxLength={30}
        doneLabel={t.ui.ok}
        onChange={setName}
        onClose={() => setKeyboard(null)}
      />
      <OnScreenKeyboard
        open={keyboard === "cpf"}
        mode="numeric"
        title={t.ui.cpfLabel}
        value={cpf}
        maxLength={11}
        display={maskCpf}
        doneLabel={t.ui.ok}
        onChange={setCpf}
        onClose={() => setKeyboard(null)}
      />

      {sheetProduct && (
        <ProductSheet
          key={sheetProduct.id}
          product={sheetProduct}
          groups={sheetGroups}
          upgrade={pickUpgrade(sheetGroups, merch.upgradePriority)}
          onClose={() => setSheetProduct(null)}
          onAdd={(p, q, s) => {
            setSheetProduct(null);
            cart.add(p, q, s);
          }}
        />
      )}

      {dialog}
    </main>
  );
}
