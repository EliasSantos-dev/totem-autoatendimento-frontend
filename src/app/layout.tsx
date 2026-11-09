import type { Metadata } from "next";
import { Bangers, Nunito } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { IdleTimerProvider } from "@/components/IdleTimerProvider";
import { LanguageProvider } from "@/lib/i18n/i18n";
import { HealthGate } from "@/components/HealthGate";
import { CartProvider } from "@/lib/cart/CartProvider";

const bangers = Bangers({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bangers",
});

const nunito = Nunito({
  weight: ["400", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  title: "Totem 90s Burgers",
  description: "Totem de Autoatendimento 90s Burgers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${bangers.variable} ${nunito.variable} font-ui antialiased bg-paper text-ink overflow-hidden`}
      >
        <Providers>
          <LanguageProvider>
            <HealthGate>
              <CartProvider>
                <IdleTimerProvider>{children}</IdleTimerProvider>
              </CartProvider>
            </HealthGate>
          </LanguageProvider>
        </Providers>
      </body>
    </html>
  );
}
