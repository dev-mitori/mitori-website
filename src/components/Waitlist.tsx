import { useId, useState, type FormEvent } from "react";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { analyticsBlocked, track } from "@/lib/analytics";
import { CONTACT, currency, price } from "@/lib/offer";
import { cn } from "@/lib/utils";

// Set by the FAQ's "Tell me when it's on Mac" button, carried on the sign-up.
let wantsMac = false;
export function markWantsMac() {
  wantsMac = true;
}

const INTERESTS = [
  { key: "interest_coach_review", label: `Have a black belt review one of my Matches in Mitori (about ${price.review})` },
  { key: "interest_annotation_pack", label: `Annotated top-level Matches for one guard (about ${price.pack} a pack)` },
  { key: "interest_coach_licence", label: "I coach and want to review my students' Matches" },
] as const;
type InterestKey = (typeof INTERESTS)[number]["key"];

export function Waitlist({ placement, className }: { placement: "hero" | "pricing"; className?: string }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [interests, setInterests] = useState<Record<InterestKey, boolean>>({
    interest_coach_review: false,
    interest_annotation_pack: false,
    interest_coach_licence: false,
  });
  const [joined, setJoined] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    const address = email.trim();
    track("waitlist_joined", { email: address, placement, currency, wants_mac: wantsMac, ...interests });
    for (const { key } of INTERESTS) if (interests[key]) track(key, { email: address, placement });
    setJoined(true);
  }

  if (joined) return <ThankYou email={email.trim()} className={className} />;

  return (
    <form onSubmit={submit} className={cn("w-full max-w-xl", className)} aria-label="Join the waitlist">
      <div className={cn("flex flex-col gap-3", placement === "hero" && "sm:flex-row")}>
        <label htmlFor={`${id}-email`} className="sr-only">
          Email
        </label>
        <input
          id={`${id}-email`}
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-12 min-h-12 w-full rounded-full sm:flex-1 border border-line bg-panel px-5 text-[15px] text-white placeholder:text-muted/70 outline-none focus:border-accent focus:ring-2 focus:ring-accent/40"
        />
        <ShimmerButton
          type="submit"
          background="linear-gradient(135deg, #7b62f0, #5a44bf)"
          shimmerColor="#e9e3ff"
          className="h-12 px-6 text-[15px] font-semibold whitespace-nowrap"
        >
          Join the waitlist, founder price {price.founder}
        </ShimmerButton>
      </div>
      <fieldset className="mt-4 text-left">
        <legend className="mb-2 text-sm text-muted">Also interested? (optional)</legend>
        <div className="space-y-2">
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
        </div>
      </fieldset>
    </form>
  );
}

function ThankYou({ email, className }: { email: string; className?: string }) {
  const [answer, setAnswer] = useState("");
  const [call, setCall] = useState(false);
  const [sent, setSent] = useState(false);
  const blocked = analyticsBlocked();

  function submit(event: FormEvent) {
    event.preventDefault();
    track("waitlist_feedback", { email, answer: answer.trim(), wants_call: call });
    setSent(true);
  }

  return (
    <div
      role="status"
      className={cn("w-full max-w-xl rounded-2xl border border-line bg-panel/80 p-6 text-left backdrop-blur", className)}
    >
      <p className="text-lg font-semibold text-white">You're on the list.</p>
      <p className="mt-1 text-sm text-muted">
        We'll email {email} when Mitori launches, with your founder price of {price.founder}.
      </p>
      {blocked && (
        <p className="mt-3 rounded-lg bg-amber-500/10 p-3 text-sm text-amber-200">
          Your browser blocked the sign-up from reaching us (often an ad blocker). Please email{" "}
          <a className="underline" href={`mailto:${CONTACT}?subject=Mitori waitlist`}>
            {CONTACT}
          </a>{" "}
          instead, and we'll add you.
        </p>
      )}
      {sent ? (
        <p className="mt-5 text-sm text-zinc-300">Thank you, that helps a lot.</p>
      ) : (
        <form onSubmit={submit} className="mt-5 space-y-3">
          <label className="block text-sm font-medium text-white">
            One question: what would make you buy on day one?
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              rows={3}
              className="mt-2 w-full rounded-xl border border-line bg-ink px-4 py-3 text-sm font-normal text-white outline-none focus:border-accent focus:ring-2 focus:ring-accent/40"
            />
          </label>
          <label className="flex cursor-pointer items-start gap-2.5 text-sm text-zinc-300">
            <input type="checkbox" checked={call} onChange={(e) => setCall(e.target.checked)} className="mt-0.5 size-4 accent-accent" />
            I'm up for a 20-minute call about how I study my Matches. Email me to set a time.
          </label>
          <button
            type="submit"
            disabled={!answer.trim() && !call}
            className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-ink transition hover:bg-zinc-200 disabled:opacity-40"
          >
            Send
          </button>
        </form>
      )}
    </div>
  );
}
