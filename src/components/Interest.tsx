import { useEffect, useId, useState, type FormEvent } from "react";
import { analyticsBlocked, track } from "@/lib/analytics";
import { CONTACT, price } from "@/lib/offer";
import { cn } from "@/lib/utils";

// Measures interest in what Mitori doesn't sell yet: each ticked box is its own event.
export const INTERESTS = [
  { key: "interest_coach_review", label: `Have a black belt review one of my Matches in Mitori (about ${price.review})` },
  { key: "interest_annotation_pack", label: `Annotated top-level Matches for one guard (about ${price.pack} a pack)` },
  { key: "interest_coach_licence", label: "I coach and want to review my students' Matches" },
  { key: "interest_mac", label: "Tell me when Mitori is on Mac" },
] as const;
type InterestKey = (typeof INTERESTS)[number]["key"];
const none = Object.fromEntries(INTERESTS.map(({ key }) => [key, false])) as Record<InterestKey, boolean>;

let preset: InterestKey | null = null;
/** Ticks a box before the form is reached, e.g. from the FAQ's Mac link. */
export function presetInterest(key: InterestKey) {
  preset = key;
  window.dispatchEvent(new Event("mitori:preset-interest"));
}

export function InterestForm({ className }: { className?: string }) {
  const id = useId();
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

  const ticked = INTERESTS.filter(({ key }) => interests[key]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const address = email.trim() || null;
    track("interest_submitted", { email: address, wants_call: call, ...interests });
    for (const { key } of ticked) track(key, { email: address });
    setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className={cn("rounded-2xl border border-line bg-panel/80 p-6", className)}>
        <p className="font-semibold text-white">Thank you, that helps decide what comes next.</p>
        {analyticsBlocked() && (
          <p className="mt-3 rounded-lg bg-amber-500/10 p-3 text-sm text-amber-200">
            Your browser blocked this from reaching us (often an ad blocker). Please email{" "}
            <a className="underline" href={`mailto:${CONTACT}`}>{CONTACT}</a> instead.
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={cn("space-y-4", className)} aria-label="Also interested?">
      <div className="space-y-2.5">
        {INTERESTS.map(({ key, label }) => (
          <label key={key} className="flex cursor-pointer items-start gap-2.5 text-sm text-zinc-300">
            <input
              type="checkbox"
              checked={interests[key]}
              onChange={(e) => setInterests((was) => ({ ...was, [key]: e.target.checked }))}
              className="mt-0.5 size-4 shrink-0 accent-accent"
            />
            {label}
          </label>
        ))}
        <label className="flex cursor-pointer items-start gap-2.5 text-sm text-zinc-300">
          <input type="checkbox" checked={call} onChange={(e) => setCall(e.target.checked)} className="mt-0.5 size-4 shrink-0 accent-accent" />
          I'm up for a 20-minute call about how I study my Matches
        </label>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`${id}-email`} className="sr-only">Email</label>
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          required={call || interests.interest_mac}
          placeholder={call || interests.interest_mac ? "you@example.com" : "you@example.com (optional)"}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-11 min-h-11 w-full rounded-full border border-line bg-ink px-5 text-sm text-white placeholder:text-muted/70 outline-none focus:border-accent focus:ring-2 focus:ring-accent/40 sm:flex-1"
        />
        <button
          type="submit"
          disabled={ticked.length === 0 && !call}
          className="h-11 rounded-full bg-white px-5 text-sm font-semibold text-ink transition hover:bg-zinc-200 disabled:opacity-40"
        >
          Send
        </button>
      </div>
    </form>
  );
}
