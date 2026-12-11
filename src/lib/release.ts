import { useEffect, useState } from "react";
import { LANG_INFO, useI18n, type Lang } from "@/i18n";

// The current release, as installed apps see it: publishing a release in
// dev-mitori/mitori-releases writes this file, so the page never needs a change.
const FEED = "https://updates.getmitori.com/stable/latest.json";
const APP_INSTALLER = "https://updates.getmitori.com/stable/Mitori.appinstaller";
/** Without the feed (or JavaScript) this still forwards to the current download. */
export const DOWNLOAD_FALLBACK = "https://updates.getmitori.com/stable/download/";

export const PLATFORMS = ["windows", "macos", "linux"] as const;
export type Platform = (typeof PLATFORMS)[number];
export const RELEASE_FEEDS: Record<Platform, string> = {
  windows: FEED,
  macos: "https://updates.getmitori.com/stable/macos-aarch64/latest.json",
  linux: "https://updates.getmitori.com/stable/linux-x86_64/latest.json",
};
export type Releases = Record<Platform, Release | null>;

export type Release = {
  platform: Platform;
  version: string;
  date: string;
  href: string;
  package: "msix" | "exe" | "dmg" | "appimage";
  status: "preview" | "supported";
  minimumSystem?: string;
  /** The notes' Markdown bullets, as HTML: **bold** and `code` are all they use. */
  notes: string[];
};

const object = (value: unknown): Record<string, unknown> | null =>
  value !== null && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : null;

function packageUrl(value: unknown, extension: RegExp): string | null {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && extension.test(url.pathname) ? url.href : null;
  } catch {
    return null;
  }
}

/** Initial-install packages are distinct from the Tauri updater payload. */
export function parseRelease(value: unknown, platform: Platform, lang: Lang): Release | null {
  const feed = object(value);
  const download = object(feed?.download);
  const pubDate = platform === "windows" ? feed?.pubDate : feed?.pub_date;
  const date = typeof pubDate === "string" ? new Date(pubDate) : null;
  if (!feed || typeof feed.version !== "string" || !feed.version.trim() || !date || Number.isNaN(date.getTime())) return null;
  const common = {
    platform,
    version: feed.version,
    date: date.toLocaleDateString(LANG_INFO[lang].locale, { dateStyle: "long" }),
    notes: notePoints(typeof feed.notes === "string" ? feed.notes : "", lang),
  };
  if (platform === "windows") {
    const url = packageUrl(feed.msixUrl, /\.msix$/i) ?? packageUrl(feed.url, /\.(msix|exe)$/i);
    if (!url) return null;
    const msix = /\.msix$/i.test(new URL(url).pathname);
    return { ...common, href: msix ? APP_INSTALLER : url, package: msix ? "msix" : "exe", status: "supported" };
  }
  if (!download || typeof download.sha256 !== "string" || !/^[a-f0-9]{64}$/i.test(download.sha256)) return null;
  const expectedPackage = platform === "macos" ? "dmg" : "appimage";
  const href = packageUrl(download.url, platform === "macos" ? /\.dmg$/i : /\.AppImage$/i);
  if (download.package !== expectedPackage || !href || !["preview", "supported"].includes(String(download.status))) return null;
  return {
    ...common,
    href,
    package: expectedPackage,
    status: download.status as "preview" | "supported",
    minimumSystem: typeof download.minimumSystem === "string" ? download.minimumSystem : undefined,
  };
}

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

export async function loadRelease(platform: Platform, lang: Lang, signal?: AbortSignal): Promise<Release | null> {
  try {
    const response = await fetch(RELEASE_FEEDS[platform], { cache: "no-cache", signal });
    return response.ok ? parseRelease(await response.json(), platform, lang) : null;
  } catch {
    return null;
  }
}

export function useLatestReleases() {
  const { lang } = useI18n();
  const [releases, setReleases] = useState<Releases>({ windows: null, macos: null, linux: null });
  useEffect(() => {
    const controller = new AbortController();
    for (const platform of PLATFORMS) {
      void loadRelease(platform, lang, controller.signal).then((release) => {
        if (!controller.signal.aborted) setReleases((current) => ({ ...current, [platform]: release }));
      });
    }
    return () => controller.abort();
  }, [lang]);
  return releases;
}
