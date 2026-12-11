// Where each page language finds its screenshots and its build of the demo, and the
// demo Match's title (the editor screenshot's window title). One demo build serves
// every language through its ?lang parameter; English asks for it too, so the demo
// does not fall back to the visitor's browser language.
import type { Lang } from "@/i18n";

export type Media = {
  /** Folder of library.webp, editor.webp, analytics.webp and work-on.webp. */
  screens: string;
  /** Folder of the demo's index.html. */
  demo: string;
  /** The Match shown in the editor screenshot and opened by the demo's editor tab. */
  editorTitle: string;
};

const english: Media = { screens: "/screens/", demo: "/demo/?lang=en", editorTitle: "1st Round" };

export const MEDIA: Record<Lang, Media> = {
  en: english,
  de: { screens: "/screens/de/", demo: "/demo/?lang=de", editorTitle: "Erstes Match" },
  "pt-br": { screens: "/screens/pt-br/", demo: "/demo/?lang=pt-br", editorTitle: "Primeira luta" },
};
