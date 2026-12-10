import { useEffect, useState } from "react";
import { AnimatedThemeToggler } from "@/components/magicui/animated-theme-toggler";
import { useI18n } from "@/i18n";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type Theme = "light" | "dark";
const query = () => matchMedia("(prefers-color-scheme: dark)");
/** The system's theme; light while the build prerenders the page. */
const systemTheme = (): Theme => (typeof matchMedia === "function" && query().matches ? "dark" : "light");

function stored(): Theme | null {
  try {
    const value = localStorage.getItem("theme");
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

/**
 * Light or dark, revealed with Magic UI's animated toggler. Until the visitor
 * picks one, the page follows the system. The script in index.html applies the
 * choice before first paint.
 */
export function ThemeSwitch({ className }: { className?: string }) {
  const [choice, setChoice] = useState<Theme | null>(stored);
  const [system, setSystem] = useState<Theme>(systemTheme);
  const t = useI18n().t.theme;
  const theme = choice ?? system;

  useEffect(() => {
    if (choice) return;
    const media = query();
    const follow = () => {
      setSystem(media.matches ? "dark" : "light");
      document.documentElement.classList.toggle("dark", media.matches);
    };
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, [choice]);

  function change(next: Theme) {
    setChoice(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* Private mode: the choice lasts for this page only. */
    }
    track("theme_changed", { theme: next });
  }

  return (
    <AnimatedThemeToggler
      theme={theme}
      onThemeChange={change}
      aria-label={theme === "dark" ? t.toLight : t.toDark}
      title={theme === "dark" ? t.light : t.dark}
      className={cn(
        "grid size-8 place-items-center rounded-full border border-line text-muted transition hover:text-fg [&_svg]:size-4",
        className,
      )}
    />
  );
}
