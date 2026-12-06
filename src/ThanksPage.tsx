import { useEffect } from "react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { track } from "@/lib/analytics";
import { CONTACT } from "@/lib/offer";
import { DOWNLOAD_FALLBACK, useLatestRelease } from "@/lib/release";

// Polar's checkout sends buyers here: getmitori.com/thanks/?checkout_id={CHECKOUT_ID}
export function Thanks() {
  const release = useLatestRelease();
  useEffect(() => {
    const checkout = new URLSearchParams(location.search).get("checkout_id");
    track("purchase_completed", { checkout_id: checkout });
  }, []);

  const steps = [
    <>Your licence key is in the email from Polar (check spam if it isn't there in a few minutes).</>,
    <>Download and install Mitori, if you haven't already.</>,
    <>
      In Mitori, open <strong className="text-white">Settings</strong>, then <strong className="text-white">Licence</strong>, paste the key
      and choose <strong className="text-white">Activate</strong>. Mitori is unlocked straight away.
    </>,
  ];

  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-ink px-6 text-zinc-100 antialiased">
      <DotPattern glow={false} className="-z-10 text-white/10 [mask-image:radial-gradient(50rem_circle_at_50%_0%,white,transparent_70%)]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-[30rem] bg-[radial-gradient(36rem_20rem_at_50%_0%,rgba(123,98,240,0.28),transparent)]" />
      <main className="mx-auto max-w-2xl py-20 sm:py-28">
        <BlurFade>
          <a href="/" className="flex items-center gap-2.5 font-semibold text-white">
            <img src="/icon.svg" alt="" className="size-7" />
            Mitori
          </a>
        </BlurFade>
        <BlurFade delay={0.08}>
          <h1 className="mt-12 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Thank you for buying Mitori.</h1>
          <p className="mt-4 text-lg text-zinc-400">You're one of the first. Here's how to activate it.</p>
        </BlurFade>
        <BlurFade delay={0.16}>
          <ol className="mt-10 space-y-5">
            {steps.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-accent/40 bg-accent/10 text-sm font-semibold text-accent">
                  {i + 1}
                </span>
                <p className="pt-1 text-zinc-300">{step}</p>
              </li>
            ))}
          </ol>
        </BlurFade>
        <BlurFade delay={0.24} className="mt-10">
          <ShimmerButton
            type="button"
            onClick={() => {
              track("download_clicked", { version: release?.version ?? null, package: release?.package ?? null, placement: "thanks" });
              location.href = release?.href ?? DOWNLOAD_FALLBACK;
            }}
            background="linear-gradient(135deg, #7b62f0, #5a44bf)"
            shimmerColor="#e9e3ff"
            className="h-12 px-7 text-[15px] font-semibold"
          >
            {release ? `Download Mitori ${release.version} for Windows` : "Download Mitori for Windows"}
          </ShimmerButton>
          <p className="mt-8 text-sm text-muted">
            Your key works on up to 3 computers. To move it, deactivate it in Settings first, or free a computer in Polar's customer
            portal (linked in the same email). Anything wrong? Write to{" "}
            <a className="text-zinc-300 underline" href={`mailto:${CONTACT}`}>{CONTACT}</a>.
          </p>
        </BlurFade>
      </main>
    </div>
  );
}
