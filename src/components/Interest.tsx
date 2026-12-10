import { useEffect, useId, useState, type FormEvent } from "react";
import { useI18n } from "@/i18n";
import { analyticsBlocked, track } from "@/lib/analytics";
import { CONTACT } from "@/lib/offer";
import { cn } from "@/lib/utils";

// Measures interest in what Mitori doesn't sell yet: each ticked box is its own event.
// Their labels are in the dictionaries (interest.options).
export const INTERESTS = ["interest_coach_review", "interest_annotation_pack", "interest_coach_licence", "interest_mac"] as const;
type InterestKey = (typeof INTERESTS)[number];
const none = Object.fromEntries(INTERESTS.map((key) => [key, false])) as Record<InterestKey, boolean>;

let preset: InterestKey | null = null;
/** Ticks a box before the form is reached, e.g. from the FAQ's Mac link. */
export function presetInterest(key: InterestKey) {
  preset = key;
  window.dispatchEvent(new Event("mitori:preset-interest"));
}

export function InterestForm({ className }: { className?: string }) {
  const id = useId();
  const { interest, pricing } = useI18n().t;
  const [email, setEmail] = useState("");
  const [interests, setInterests] = useState(none);
  const [call, setCall] = useState(false);
  const [sent, setSent] = useState(false);

  // Pick up a box ticked from elsewhere on the page.
  useEffect(() => {
    const apply = () => {
      const key = preset;
      if (key) setInterests((was) => ({ ...was, [key]: true }));
    };
    window.addEventListener("mitori:preset-interest", apply);
    return () => window.removeEventListener("mitori:preset-interest", apply);
  }, []);

  const ticked = INTERESTS.filter((key) => interests[key]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const address = email.trim() || null;
    track("interest_submitted", { email: address, wants_call: call, ...interests });
    for (const key of ticked) track(key, { email: address });
    setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className={cn("rounded-2xl border border-line bg-panel/80 p-6", className)}>
        <p className="font-semibold text-fg">{interest.thanks}</p>
        {analyticsBlocked() && (
          <p className="mt-3 rounded-lg bg-amber-500/10 p-3 text-sm text-amber-800 dark:text-amber-200">
            {interest.blocked(<a className="underline" href={`mailto:${CONTACT}`}>{CONTACT}</a>)}
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={cn("space-y-4", className)} aria-label={pricing.interestTitle}>
      <div className="space-y-2.5">
        {INTERESTS.map((key) => (
          <label key={key} className="flex cursor-pointer items-start gap-2.5 text-sm text-body">
            <input
              type="checkbox"
              checked={interests[key]}
              onChange={(e) => setInterests((was) => ({ ...was, [key]: e.target.checked }))}
              className="mt-0.5 size-4 shrink-0 accent-accent"
            />
            {interest.options[key]}
          </label>
        ))}
        <label className="flex cursor-pointer items-start gap-2.5 text-sm text-body">
          <input type="checkbox" checked={call} onChange={(e) => setCall(e.target.checked)} className="mt-0.5 size-4 shrink-0 accent-accent" />
          {interest.call}
        </label>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`${id}-email`} className="sr-only">{interest.email}</label>
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          required={call || interests.interest_mac}
          placeholder={call || interests.interest_mac ? interest.placeholder : interest.placeholderOptional}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-11 min-h-11 w-full rounded-full border border-line bg-ink px-5 text-sm text-fg placeholder:text-muted/70 outline-none focus:border-accent focus:ring-2 focus:ring-accent/40 sm:flex-1"
        />
        <button
          type="submit"
          disabled={ticked.length === 0 && !call}
          className="h-11 rounded-full bg-fg px-5 text-sm font-semibold text-ink transition hover:opacity-85 disabled:opacity-40"
        >
          {interest.send}
        </button>
      </div>
    </form>
  );
}
