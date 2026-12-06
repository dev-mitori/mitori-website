import { useEffect, useState } from "react";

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

export function useLatestRelease() {
  const [release, setRelease] = useState<Release | null>(null);
  useEffect(() => {
    fetch(FEED, { cache: "no-cache" })
      .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
      .then((feed: { version: string; url: string; pubDate: string; notes?: string }) => {
        const msix = /\.msix$/i.test(new URL(feed.url).pathname);
        setRelease({
          version: feed.version,
          date: new Date(feed.pubDate).toLocaleDateString("en", { dateStyle: "long" }),
          href: msix ? APP_INSTALLER : feed.url,
          package: msix ? "msix" : "exe",
          notes: (feed.notes ?? "")
            .split(/\r?\n/)
            .map((line) => line.match(/^\s*[-*]\s+(.*)/))
            .filter((match): match is RegExpMatchArray => match !== null)
            .map(([, text]) => inline(text)),
        });
      })
      .catch(() => {
        /* The link already forwards to the current download. */
      });
  }, []);
  return release;
}
