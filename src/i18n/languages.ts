// The page languages: English at /, German at /de/, Brazilian Portuguese at /pt-br/.
// Plain data and pure functions, shared by the browser and the build's prerender.

export const LANGS = ["en", "de", "pt-br"] as const;
export type Lang = (typeof LANGS)[number];

/** The pages that exist in every language. */
export type Page = "home" | "thanks";
export const PAGES: readonly Page[] = ["home", "thanks"];

export const SITE = "https://getmitori.com";

export const LANG_INFO: Record<Lang, {
  /** `<html lang>` and `hreflang`. */
  tag: string;
  /** For `Intl` (prices, dates). Plain "en" formats dollars as "$79". */
  locale: string;
  /** Open Graph `og:locale`. */
  og: string;
  /** The language's name in itself, for the switcher and the hint. */
  name: string;
  short: string;
  base: string;
}> = {
  en: { tag: "en", locale: "en", og: "en_GB", name: "English", short: "EN", base: "/" },
  de: { tag: "de", locale: "de", og: "de_DE", name: "Deutsch", short: "DE", base: "/de/" },
  "pt-br": { tag: "pt-BR", locale: "pt-BR", og: "pt_BR", name: "Português (Brasil)", short: "PT", base: "/pt-br/" },
};

export function pagePath(lang: Lang, page: Page) {
  return LANG_INFO[lang].base + (page === "thanks" ? "thanks/" : "");
}

export function langFromPath(pathname: string): Lang {
  const match = pathname.match(/^\/(de|pt-br)(\/|$)/i);
  return match ? (match[1].toLowerCase() as Lang) : "en";
}

export function pageFromPath(pathname: string): Page {
  return /\/thanks(\/|$)/.test(pathname) ? "thanks" : "home";
}

/** The first of the browser's languages that the site speaks (any de* is German, any pt* pt-BR), if any. */
export function langFromBrowser(languages: readonly string[]): Lang | null {
  for (const language of languages) {
    const code = language.toLowerCase();
    if (code.startsWith("de")) return "de";
    if (code.startsWith("pt")) return "pt-br";
    if (code.startsWith("en")) return "en";
  }
  return null;
}
