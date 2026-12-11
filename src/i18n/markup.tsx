// The few bits of markup the dictionaries use inside a sentence.
import type { ReactNode } from "react";

/** A name the visitor will see in the app (a menu, a button). */
export function B({ children }: { children: ReactNode }) {
  return <strong className="text-fg">{children}</strong>;
}

/** A file name. */
export function Code({ children }: { children: ReactNode }) {
  return <code className="text-fg">{children}</code>;
}
