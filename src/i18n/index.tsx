// The page language and its text. The page's language comes from its path (/, /de/,
// /pt-br/), is fixed for the life of the page, and reaches components through one
// context. The build prerenders each language's pages (scripts/prerender.mjs).
import { createContext, useContext, useMemo, type ReactNode } from "react";
import { formatPrices, type Prices } from "@/lib/offer";
import { de } from "./de";
import { en, type Dictionary } from "./en";
import { LANG_INFO, type Lang } from "./languages";
import { ptBr } from "./pt-br";

export * from "./languages";
export type { Dictionary };

export const DICTIONARIES: Record<Lang, Dictionary> = { en, de, "pt-br": ptBr };

type I18n = { lang: Lang; t: Dictionary; locale: string; prices: Prices };
const Context = createContext<I18n | null>(null);

export function I18nProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const value = useMemo(() => {
    const { locale } = LANG_INFO[lang];
    return { lang, t: DICTIONARIES[lang], locale, prices: formatPrices(locale) };
  }, [lang]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useI18n() {
  const value = useContext(Context);
  if (!value) throw new Error("useI18n needs an I18nProvider");
  return value;
}
