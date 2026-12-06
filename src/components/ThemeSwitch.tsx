import { useEffect, useState } from "react";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type Choice = "system" | "light" | "dark";
const query = () => matchMedia("(prefers-color-scheme: dark)");

function apply(choice: Choice) {
  const dark = choice === "dark" || (choice === "system" && query().matches);
  document.documentElement.classList.toggle("dark", dark);
}

function stored(): Choice {
  try {
    const value = localStorage.getItem("theme");
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
}

const icons: Record<Choice, React.ReactNode> = {
  system: <path d="M3 5h18v11H3zM8 20h8M12 16v4" />,
  light: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  dark: <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" />,
};
const labels: Record<Choice, string> = { system: "System", light: "Light", dark: "Dark" };

/** System (the default), light or dark. The script in index.html applies the choice before first paint. */
export function ThemeSwitch({ className }: { className?: string }) {
  const [choice, setChoice] = useState<Choice>(stored);

  useEffect(() => {
    apply(choice);
    if (choice !== "system") return;
    const media = query();
    const follow = () => apply("system");
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, [choice]);

  function choose(next: Choice) {
    setChoice(next);
    try {
      if (next === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", next);
    } catch {
      /* Private mode: the choice lasts for this page only. */
    }
    track("theme_changed", { theme: next });
  }

  return (
    <div role="radiogroup" aria-label="Colour theme" className={cn("flex rounded-full border border-line p-0.5", className)}>
      {(Object.keys(labels) as Choice[]).map((option) => (
        <button
          key={option}
          type="button"
          role="radio"
          aria-checked={choice === option}
          aria-label={labels[option]}
          title={labels[option]}
          onClick={() => choose(option)}
          className={cn(
            "grid size-7 place-items-center rounded-full text-muted transition hover:text-fg",
            choice === option && "bg-fg/10 text-fg",
          )}
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            {icons[option]}
          </svg>
        </button>
      ))}
    </div>
  );
}
