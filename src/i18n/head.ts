// The <head> tags that differ per language: title, description, Open Graph text,
// canonical URL and the hreflang alternates (x-default is the English page).
import { DICTIONARIES } from "./index";
import { LANG_INFO, LANGS, pagePath, SITE, type Lang, type Page } from "./languages";

const escape = (text: string) =>
  text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export function headTags(lang: Lang, page: Page): string {
  const meta = DICTIONARIES[lang].meta[page];
  const url = SITE + pagePath(lang, page);
  return [
    `<title>${escape(meta.title)}</title>`,
    `<meta name="description" content="${escape(meta.description)}">`,
    `<link rel="canonical" href="${url}">`,
    ...LANGS.map((other) => `<link rel="alternate" hreflang="${LANG_INFO[other].tag}" href="${SITE + pagePath(other, page)}">`),
    `<link rel="alternate" hreflang="x-default" href="${SITE + pagePath("en", page)}">`,
    `<meta property="og:title" content="${escape(meta.ogTitle)}">`,
    `<meta property="og:description" content="${escape(meta.ogDescription)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:locale" content="${LANG_INFO[lang].og}">`,
    ...LANGS.filter((other) => other !== lang).map((other) => `<meta property="og:locale:alternate" content="${LANG_INFO[other].og}">`),
  ].join("\n  ");
}
