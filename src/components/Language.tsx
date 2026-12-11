// Choosing the page language: the header's switcher, and a hint for visitors whose
// browser speaks another of the site's languages. There is no automatic redirect.
import { useEffect, useState } from "react";
import { DICTIONARIES, LANG_INFO, LANGS, langFromBrowser, pagePath, useI18n, type Lang, type Page } from "@/i18n";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const HINT_KEY = "language-hint";

function hintDismissed() {
  try {
    return localStorage.getItem(HINT_KEY) === "dismissed";
  } catch {
    return false;
  }
}

/** Once the visitor has dismissed the hint or picked a language, the hint stays away. */
function dismissHint() {
  try {
    localStorage.setItem(HINT_KEY, "dismissed");
  } catch {
    /* Private mode: the hint stays away for this page only. */
  }
}

/** Go to `to`'s version of this page, keeping the place on it. */
function follow(event: React.MouseEvent<HTMLAnchorElement>, from: Lang, to: Lang, page: Page, placement: string) {
  dismissHint();
  track("language_changed", { from: LANG_INFO[from].tag, to: LANG_INFO[to].tag, placement });
  // The hash is the place on the home page. The thanks page's query is the checkout, left behind.
  if (page === "home") event.currentTarget.href = pagePath(to, page) + location.hash;
}

export function LanguageSwitch({ page, className }: { page: Page; className?: string }) {
  const { lang, t } = useI18n();
  return (
    <nav aria-label={t.language.switchLabel} className={cn("flex items-center text-xs font-medium", className)}>
      {LANGS.map((other) =>
        other === lang ? (
          <span key={other} aria-current="page" title={LANG_INFO[other].name} className="rounded-full px-1.5 py-1 text-fg">
            {LANG_INFO[other].short}
          </span>
        ) : (
          <a
            key={other}
            href={pagePath(other, page)}
            hrefLang={LANG_INFO[other].tag}
            lang={LANG_INFO[other].tag}
            title={LANG_INFO[other].name}
            onClick={(event) => follow(event, lang, other, page, "switcher")}
            className="rounded-full px-1.5 py-1 text-muted transition hover:text-fg"
          >
            {LANG_INFO[other].short}
          </a>
        ),
      )}
    </nav>
  );
}

/** Suggests the browser's language when it is another of the site's, in that language. */
export function LanguageHint({ page }: { page: Page }) {
  const { lang } = useI18n();
  const [suggested, setSuggested] = useState<Lang | null>(null);

  useEffect(() => {
    if (hintDismissed()) return;
    const browser = langFromBrowser(navigator.languages?.length ? navigator.languages : [navigator.language]);
    setSuggested(browser && browser !== lang ? browser : null);
  }, [lang]);

  if (!suggested) return null;
  const text = DICTIONARIES[suggested].language;
  return (
    <div
      role="note"
      lang={LANG_INFO[suggested].tag}
      className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-line bg-panel/95 py-2.5 pr-2 pl-5 text-sm shadow-xl backdrop-blur sm:right-6 sm:left-auto sm:mx-0"
    >
      <p className="flex-1 text-body">{text.hint}</p>
      <a
        href={pagePath(suggested, page)}
        hrefLang={LANG_INFO[suggested].tag}
        onClick={(event) => follow(event, lang, suggested, page, "hint")}
        className="shrink-0 rounded-full bg-fg px-4 py-1.5 font-semibold text-ink transition hover:opacity-85"
      >
        {text.hintAction}
      </a>
      <button
        type="button"
        aria-label={text.dismiss}
        onClick={() => {
          dismissHint();
          setSuggested(null);
        }}
        className="shrink-0 rounded-full px-2.5 py-1.5 text-muted hover:text-fg"
      >
        ✕
      </button>
    </div>
  );
}
