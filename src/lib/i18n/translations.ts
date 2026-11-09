import { ui } from "./ui";

export const translations = {
  pt: { ui: ui.pt },
  en: { ui: ui.en },
  es: { ui: ui.es },
};

export type Language = keyof typeof translations;
export type TranslationKeys = typeof translations.pt;
