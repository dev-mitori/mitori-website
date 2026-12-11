import type { Lang } from "@/i18n/languages";

// The launch offer, from the "Mitori offer and price proposal" doc. Buyers in the
// Americas see dollars (sales tax added at checkout); everyone else euros incl. VAT.
// The amounts are the same in every page language; only their formatting changes.
const americas = Intl.DateTimeFormat().resolvedOptions().timeZone?.startsWith("America/") ?? false;

export const currency: "USD" | "EUR" = americas ? "USD" : "EUR";
export const AMOUNTS = { licence: 79, founder: 49, renewal: 39, founderRenewal: 29 };
export type Prices = Record<keyof typeof AMOUNTS, string>;

/** The offer's prices, written the way `locale` writes money: €49, 49 €, € 49. */
export function formatPrices(locale: string): Prices {
  const format = new Intl.NumberFormat(locale, { style: "currency", currency, minimumFractionDigits: 0, maximumFractionDigits: 0 });
  return {
    licence: format.format(AMOUNTS.licence),
    founder: format.format(AMOUNTS.founder),
    renewal: format.format(AMOUNTS.renewal),
    founderRenewal: format.format(AMOUNTS.founderRenewal),
  };
}

// TODO(Noah): confirm the address people should write to.
export const CONTACT = "hello@getmitori.com";

// The Polar checkout link for the Mitori licence per page language, with the founder
// discount (€49, limited to the first 100 buyers) applied to it. Each link's success
// URL is that language's thanks page (/thanks/, /de/thanks/, /pt-br/thanks/).
export const CHECKOUT_URL: Record<Lang, string> = {
  en: "https://buy.polar.sh/polar_cl_xYgv6hiTBTC6Gu5PRENtWvonfcSuzvxOCClO22TrtD1",
  de: "https://buy.polar.sh/polar_cl_xZt6hfP6s0SCFYJomGJSmNZ3HAJXmM9M3858s1wuSSe",
  "pt-br": "https://buy.polar.sh/polar_cl_meVSFSoqnnh6lLd4j6bt8G3eVBmbdK9SEhHaA4Dm2SA",
};
export const FOUNDER_LIMIT = 100;
/** Set to false once the founder discount is used up: the page then shows the full price everywhere. */
export const FOUNDER_OPEN = true;
/** Which price Buy costs right now. */
export const buyPrice: keyof Prices = FOUNDER_OPEN ? "founder" : "licence";
