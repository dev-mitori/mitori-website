// TEMPORARY password screen. To remove: delete this file, the <PasswordGate>
// wrappers in src/main.tsx and src/thanks.tsx, and the "data-gated" script and style in
// index.html and thanks/index.html. Not real security: the password is in the page.
import { useState, type FormEvent, type ReactNode } from "react";

const PASSWORD = "6767";
const KEY = "mitori-gate";

export function PasswordGate({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(() => localStorage.getItem(KEY) === PASSWORD);
  const [value, setValue] = useState("");
  const [wrong, setWrong] = useState(false);

  if (open) return <>{children}</>;

  function submit(event: FormEvent) {
    event.preventDefault();
    if (value === PASSWORD) {
      localStorage.setItem(KEY, PASSWORD);
      setOpen(true);
    } else {
      setWrong(true);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-ink px-6 text-fg">
      <form onSubmit={submit} className="flex w-full max-w-xs flex-col items-center gap-4 text-center">
        <img src="/icon.svg" alt="" className="size-12" />
        <input
          type="password"
          inputMode="numeric"
          autoFocus
          aria-label="Password"
          placeholder="Password"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setWrong(false);
          }}
          className="h-11 w-full rounded-full border border-line bg-panel px-5 text-center outline-none focus:border-accent"
        />
        {wrong && <p className="text-sm text-accent">Wrong password.</p>}
        <button type="submit" className="h-11 w-full rounded-full bg-fg font-semibold text-ink hover:opacity-85">
          Enter
        </button>
      </form>
    </div>
  );
}
