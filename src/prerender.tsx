// The build's server entry: scripts/prerender.mjs renders every page in every
// language with it, so search engines read each page's text without JavaScript.
import { renderToString } from "react-dom/server";
import { App } from "./App";
import { Thanks } from "./ThanksPage";
import { I18nProvider, LANG_INFO, type Lang, type Page } from "./i18n";
import { headTags } from "./i18n/head";

export { LANGS, PAGES, pagePath } from "./i18n";

export function render(lang: Lang, page: Page) {
  const html = renderToString(<I18nProvider lang={lang}>{page === "home" ? <App /> : <Thanks />}</I18nProvider>);
  return { htmlLang: LANG_INFO[lang].tag, head: headTags(lang, page), html };
}
