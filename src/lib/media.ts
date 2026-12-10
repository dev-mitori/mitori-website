// Where each page language finds its screenshots and its build of the demo, and the
// demo Match's title (the editor screenshot's window title). Until the demo and the
// screenshots exist per language, every language uses the English set: point a
// language at its own folders here when they do.
import type { Lang } from "@/i18n";

export type Media = {
  /** Folder of library.webp, editor.webp, analytics.webp and work-on.webp. */
  screens: string;
  /** Folder of the demo's index.html. */
  demo: string;
  /** The Match shown in the editor screenshot and opened by the demo's editor tab. */
  editorTitle: string;
};

const english: Media = { screens: "/screens/", demo: "/demo/", editorTitle: "1st Round" };

export const MEDIA: Record<Lang, Media> = {
  en: english,
  de: english,
  "pt-br": english,
};
