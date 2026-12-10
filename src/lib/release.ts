import { useEffect, useState } from "react";
import { LANG_INFO, useI18n, type Lang } from "@/i18n";

// The current release, as installed apps see it: publishing a release in
// dev-mitori/mitori-releases writes this file, so the page never needs a change.
const FEED = "https://updates.getmitori.com/stable/latest.json";
const APP_INSTALLER = "https://updates.getmitori.com/stable/Mitori.appinstaller";
/** Without the feed (or JavaScript) this still forwards to the current download. */
export const DOWNLOAD_FALLBACK = "https://updates.getmitori.com/stable/download/";

export type Release = {
  version: string;
  date: string;
  href: string;
  package: "msix" | "exe";
  /** The notes' Markdown bullets, as HTML: **bold** and `code` are all they use. */
  notes: string[];
};

const escape = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const inline = (text: string) =>
  escape(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`(.+?)`/g, "<code>$1</code>");

/** The release notes' section headings for German and pt-BR, as the app's updates module reads them. */
const SECTIONS: Partial<Record<Lang, string>> = { de: "deutsch", "pt-br": "português" };
const sectionOf = (line: string) => line.match(/^##\s+(\S+)\s*$/)?.[1].toLowerCase();
const isLanguageHeading = (line: string) => Object.values(SECTIONS).includes(sectionOf(line) ?? "");

/**
 * The notes' bullet points for the page language: its `## Deutsch` or `## Português`
 * section when the notes have one, otherwise the English part before the first such heading.
 */
export function notePoints(notes: string, lang: Lang): string[] {
  const lines = notes.split(/\r?\n/);
  const heading = SECTIONS[lang];
  const start = heading ? lines.findIndex((line) => sectionOf(line) === heading) : -1;
  const upTo = (from: number, isEnd: (line: string) => boolean) => {
    const rest = lines.slice(from);
    const end = rest.findIndex(isEnd);
    return end < 0 ? rest : rest.slice(0, end);
  };
  const section = start >= 0 ? upTo(start + 1, (line) => /^#{1,2}\s/.test(line)) : upTo(0, isLanguageHeading);
  return section
    .map((line) => line.match(/^\s*[-*]\s+(.*)/))
    .filter((match): match is RegExpMatchArray => match !== null)
    .map(([, text]) => inline(text));
}

export function useLatestRelease() {
  const { lang } = useI18n();
  const [release, setRelease] = useState<Release | null>(null);
  useEffect(() => {
    fetch(FEED, { cache: "no-cache" })
      .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
      .then((feed: { version: string; url: string; pubDate: string; notes?: string }) => {
        const msix = /\.msix$/i.test(new URL(feed.url).pathname);
        setRelease({
          version: feed.version,
          date: new Date(feed.pubDate).toLocaleDateString(LANG_INFO[lang].locale, { dateStyle: "long" }),
          href: msix ? APP_INSTALLER : feed.url,
          package: msix ? "msix" : "exe",
          notes: notePoints(feed.notes ?? "", lang),
        });
      })
      .catch(() => {
        /* The link already forwards to the current download. */
      });
  }, [lang]);
  return release;
}
