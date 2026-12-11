import { useEffect } from "react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { LanguageHint, LanguageSwitch } from "@/components/Language";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { pagePath, useI18n } from "@/i18n";
import { track } from "@/lib/analytics";
import { CONTACT } from "@/lib/offer";
import { DOWNLOAD_FALLBACK, useLatestRelease } from "@/lib/release";

// Polar's checkout sends buyers here: getmitori.com/thanks/?checkout_id={CHECKOUT_ID}
export function Thanks() {
  const { lang, t } = useI18n();
  const release = useLatestRelease();
  useEffect(() => {
    // Only after a checkout: switching the page language leaves the checkout id behind.
    const checkout = new URLSearchParams(location.search).get("checkout_id");
    if (checkout) track("purchase_completed", { checkout_id: checkout });
  }, []);

  const steps = t.thanks.steps;

  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-ink px-6 text-fg antialiased">
      <DotPattern glow={false} className="-z-10 text-fg/10 [mask-image:radial-gradient(50rem_circle_at_50%_0%,white,transparent_70%)]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-[30rem] bg-[radial-gradient(36rem_20rem_at_50%_0%,var(--glow),transparent)]" />
      <main className="mx-auto max-w-2xl py-20 sm:py-28">
        <BlurFade>
          <div className="flex items-center justify-between">
            <a href={pagePath(lang, "home")} className="flex items-center gap-2.5 font-semibold text-fg">
              <img src="/icon.svg" alt="" className="size-7" />
              Mitori
            </a>
            <div className="flex items-center gap-3">
              <LanguageSwitch page="thanks" />
              <ThemeSwitch />
            </div>
          </div>
        </BlurFade>
        <BlurFade delay={0.08}>
          <h1 className="mt-12 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">{t.thanks.title}</h1>
          <p className="mt-4 text-lg text-soft">{t.thanks.lead}</p>
        </BlurFade>
        <BlurFade delay={0.16}>
          <ol className="mt-10 space-y-5">
            {steps.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-accent/40 bg-accent/10 text-sm font-semibold text-accent">
                  {i + 1}
                </span>
                <p className="pt-1 text-body">{step}</p>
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
            background="linear-gradient(135deg, var(--cta-from), var(--cta-to))"
            shimmerColor="var(--cta-shimmer)"
            className="h-12 px-7 text-[15px] font-semibold"
          >
            {release ? t.thanks.downloadVersion(release.version) : t.thanks.download}
          </ShimmerButton>
          <p className="mt-8 text-sm text-muted">
            {t.thanks.help(<a className="text-body underline" href={`mailto:${CONTACT}`}>{CONTACT}</a>)}
          </p>
        </BlurFade>
      </main>
      <LanguageHint page="thanks" />
    </div>
  );
}
