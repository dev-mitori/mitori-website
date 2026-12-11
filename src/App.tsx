import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { MagicCard } from "@/components/magicui/magic-card";
import { ShineBorder } from "@/components/magicui/shine-border";
import { AppScreenshot, LiveDemo, VideoCredit } from "@/components/AppDemo";
import { InterestForm, presetInterest } from "@/components/Interest";
import { LanguageHint, LanguageSwitch } from "@/components/Language";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { DICTIONARIES, useI18n } from "@/i18n";
import { track } from "@/lib/analytics";
import { buyPrice, CHECKOUT_URL, CONTACT, currency, formatPrices, FOUNDER_LIMIT, FOUNDER_OPEN } from "@/lib/offer";
import { DOWNLOAD_FALLBACK, useLatestRelease, type Release } from "@/lib/release";
import { cn } from "@/lib/utils";

const FFMPEG_LICENSE = "https://github.com/dev-mitori/mitori-releases/releases/latest/download/ffmpeg-LICENSE.txt";
const FFMPEG_NOTICE = "https://github.com/dev-mitori/mitori-releases/releases/latest/download/ffmpeg-NOTICE.txt";

export function App() {
  const release = useLatestRelease();
  return (
    <div className="min-h-screen overflow-x-clip bg-ink text-fg antialiased">
      <Nav />
      <main>
        <Hero release={release} />
        <Problem />
        <HowItWorks />
        <TryIt release={release} />
        <BuiltForGrappling />
        <Pricing />
        <Privacy />
        <Download release={release} />
        <Faq />
      </main>
      <Footer />
      <LanguageHint page="home" />
    </div>
  );
}

function Section({ id, eyebrow, title, children, className }: { id?: string; eyebrow?: string; title: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("mx-auto max-w-6xl scroll-mt-20 px-6 py-24", className)}>
      <BlurFade inView>
        {eyebrow && <p className="mb-3 text-sm font-medium tracking-wide text-accent">{eyebrow}</p>}
        <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{title}</h2>
      </BlurFade>
      <div className="mt-12">{children}</div>
    </section>
  );
}

function downloadClicked(release: Release | null, placement: string) {
  track("download_clicked", { version: release?.version ?? null, package: release?.package ?? null, placement });
}

/** Prices in analytics stay in one format whatever the page language: €49, $49. */
const trackedPrices = formatPrices("en");

function BuyButton({ placement, className }: { placement: string; className?: string }) {
  const { t, prices, lang } = useI18n();
  return (
    <a
      href={CHECKOUT_URL[lang]}
      onClick={() => track("buy_clicked", { placement, currency, price: trackedPrices[buyPrice] })}
      className={cn(
        "inline-flex h-12 items-center justify-center rounded-full border border-fg/15 bg-fg/5 px-6 font-semibold text-fg transition hover:border-accent hover:bg-accent/10",
        className,
      )}
    >
      {t.buy(prices[buyPrice])}
    </a>
  );
}

function Nav() {
  const { nav } = useI18n().t;
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/70 backdrop-blur-lg">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2.5 font-semibold text-fg">
          <img src="/icon.svg" alt="" className="size-7" />
          Mitori
        </a>
        <div className="flex items-center gap-1 text-sm text-soft sm:gap-6">
          <a className="hidden hover:text-fg lg:inline" href="#how">{nav.how}</a>
          <a className="hidden hover:text-fg lg:inline" href="#demo">{nav.demo}</a>
          <a className="hidden hover:text-fg sm:inline" href="#pricing">{nav.pricing}</a>
          <a className="hidden hover:text-fg md:inline" href="#faq">{nav.faq}</a>
          <a className="rounded-full border border-line px-4 py-1.5 text-fg hover:border-accent" href="#download">
            {nav.download}
          </a>
          <LanguageSwitch page="home" className="ml-1" />
          <ThemeSwitch />
        </div>
      </nav>
    </header>
  );
}

function Hero({ release }: { release: Release | null }) {
  const { t, prices } = useI18n();
  return (
    <section id="top" className="relative isolate px-6 pt-20 pb-16 sm:pt-28">
      <DotPattern
        glow={false}
        className="-z-10 text-fg/10 [mask-image:radial-gradient(60rem_circle_at_50%_0%,white,transparent_70%)]"
      />
      <div className="absolute inset-x-0 top-0 -z-10 h-[36rem] bg-[radial-gradient(40rem_24rem_at_50%_0%,var(--glow),transparent)]" />
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        {FOUNDER_OPEN && (
          <BlurFade delay={0.05}>
            <a
              href="#pricing"
              className="inline-flex items-center rounded-full border border-fg/10 bg-fg/5 px-4 py-1 text-sm transition hover:bg-fg/10"
            >
              <AnimatedShinyText className="text-soft">
                {t.hero.founderBadge(prices.founder, FOUNDER_LIMIT)}
              </AnimatedShinyText>
            </a>
          </BlurFade>
        )}
        <BlurFade delay={0.12}>
          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-balance text-fg sm:text-7xl">
            {t.hero.title}
          </h1>
        </BlurFade>
        <BlurFade delay={0.2}>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-pretty text-soft sm:text-xl">
            {t.hero.lead} <span className="text-fg">{t.hero.leadStrong}</span>
          </p>
        </BlurFade>
        <BlurFade delay={0.28} className="mt-10 flex w-full flex-col items-center">
          <div className="flex w-full flex-col justify-center gap-3 sm:flex-row">
            <ShimmerButton
              type="button"
              onClick={() => {
                downloadClicked(release, "hero");
                location.href = release?.href ?? DOWNLOAD_FALLBACK;
              }}
              background="linear-gradient(135deg, var(--cta-from), var(--cta-to))"
              shimmerColor="var(--cta-shimmer)"
              className="h-12 px-7 text-[15px] font-semibold whitespace-nowrap"
            >
              {t.hero.trial}
            </ShimmerButton>
            <BuyButton placement="hero" />
          </div>
          <p className="mt-5 text-sm text-muted">
            {FOUNDER_OPEN ? t.hero.smallFounder(prices, FOUNDER_LIMIT) : t.hero.small(prices)}
          </p>
        </BlurFade>
      </div>
      <BlurFade delay={0.4} className="mx-auto mt-20 max-w-5xl">
        <div className="relative rounded-2xl">
          <AppScreenshot screen="editor" eager className="relative" />
          <BorderBeam size={180} duration={9} colorFrom="var(--color-accent)" colorTo="var(--second)" />
        </div>
      </BlurFade>
    </section>
  );
}

function Problem() {
  const { problem } = useI18n().t;
  return (
    <Section eyebrow={problem.eyebrow} title={problem.title}>
      <div className="grid gap-6 md:grid-cols-3">
        {problem.lines.map(({ head, body }, i) => (
          <BlurFade key={head} inView delay={0.08 * i}>
            <div className="h-full border-l border-accent/50 pl-5">
              <p className="text-lg font-medium text-fg">{head}</p>
              <p className="mt-2 text-soft">{body}</p>
            </div>
          </BlurFade>
        ))}
      </div>
    </Section>
  );
}

function HowItWorks() {
  const { how } = useI18n().t;
  const steps = [
    { n: "1", ...how.steps.import, mock: <AppScreenshot screen="library" /> },
    { n: "2", ...how.steps.annotate, mock: <AppScreenshot screen="editor" /> },
    { n: "3", ...how.steps.review, mock: <AppScreenshot screen="analytics" /> },
  ];
  return (
    <Section id="how" eyebrow={how.eyebrow} title={how.title}>
      <div className="space-y-20">
        {steps.map((step, i) => (
          <BlurFade key={step.n} inView>
            <div className={cn("grid items-center gap-10 md:grid-cols-2 [&>*]:min-w-0", i % 2 === 1 && "md:[&>*:first-child]:order-2")}>
              <div>
                <span className="grid size-9 place-items-center rounded-full border border-accent/40 bg-accent/10 text-sm font-semibold text-accent">
                  {step.n}
                </span>
                <h3 className="mt-4 text-2xl font-semibold text-fg">{step.title}</h3>
                <p className="mt-3 max-w-md text-lg text-soft">{step.body}</p>
              </div>
              <div className="relative">
                <div className="absolute -inset-6 -z-10 rounded-3xl bg-accent/10 blur-3xl" />
                {step.mock}
              </div>
            </div>
          </BlurFade>
        ))}
      </div>
    </Section>
  );
}

function TryIt({ release }: { release: Release | null }) {
  const { t: { tryIt }, lang } = useI18n();
  return (
    <Section id="demo" eyebrow={tryIt.eyebrow} title={tryIt.title}>
      <BlurFade inView>
        <LiveDemo
          buyHref={CHECKOUT_URL[lang]}
          onDownload={() => {
            downloadClicked(release, "demo");
            location.href = release?.href ?? DOWNLOAD_FALLBACK;
          }}
        />
      </BlurFade>
    </Section>
  );
}

function BuiltForGrappling() {
  const { features } = useI18n().t;
  return (
    <Section eyebrow={features.eyebrow} title={features.title}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.items.map(({ head, body }, i) => (
          <BlurFade key={head} inView delay={0.05 * i} className="h-full">
            <MagicCard className="h-full rounded-2xl" gradientColor="var(--card-glow)" gradientFrom="var(--color-accent)" gradientTo="var(--second)">
              <div className="p-6">
                <p className="font-medium text-fg">{head}</p>
                <p className="mt-2 text-sm text-soft">{body}</p>
              </div>
            </MagicCard>
          </BlurFade>
        ))}
      </div>
    </Section>
  );
}

function Pricing() {
  const { t, prices } = useI18n();
  const { pricing } = t;
  const once = pricing.once(pricing.taxNote[currency]);
  return (
    <Section id="pricing" eyebrow={pricing.eyebrow} title={pricing.title}>
      <div className="grid items-start gap-12 lg:grid-cols-2">
        <BlurFade inView>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-panel p-8">
            <ShineBorder shineColor={["var(--color-accent)", "var(--second)", "var(--color-accent)"]} borderWidth={1.5} duration={12} />
            <p className="font-medium text-body">{pricing.product}</p>
            {FOUNDER_OPEN ? (
              <>
                <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-6xl font-semibold tracking-tight text-fg">{prices.founder}</span>
                  <s className="text-3xl font-medium text-muted decoration-rose-400/80 decoration-2">{prices.licence}</s>
                  <span className="text-muted">{once}</span>
                </p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1 text-sm font-medium text-accent">
                  {pricing.founder(prices, FOUNDER_LIMIT)}
                </p>
              </>
            ) : (
              <p className="mt-4 flex items-baseline gap-2">
                <span className="text-6xl font-semibold tracking-tight text-fg">{prices.licence}</span>
                <span className="text-muted">{once}</span>
              </p>
            )}
            <ul className="mt-6 space-y-3">
              {pricing.points.map((point) => (
                <li key={point} className="flex gap-3 text-body">
                  <span className="text-emerald-600 dark:text-teal-300">✓</span>
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-5 text-sm text-muted">
              {pricing.renewal(prices)}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <BuyButton placement="pricing" className="border-transparent bg-accent-strong text-white hover:bg-accent" />
              <a
                href="#download"
                className="inline-flex h-12 items-center justify-center rounded-full px-6 font-medium text-body hover:text-fg"
              >
                {pricing.tryFirst}
              </a>
            </div>
          </div>
        </BlurFade>
        <BlurFade inView delay={0.1}>
          <div id="interest" className="scroll-mt-24">
            <h3 className="text-2xl font-semibold text-fg">{pricing.interestTitle}</h3>
            <p className="mt-2 mb-6 text-soft">{pricing.interestLead}</p>
            <InterestForm />
          </div>
        </BlurFade>
      </div>
    </Section>
  );
}

function Privacy() {
  const { privacy } = useI18n().t;
  return (
    <Section eyebrow={privacy.eyebrow} title={privacy.title}>
      <div className="grid gap-8 md:grid-cols-3">
        {privacy.points.map(({ head, body }, i) => (
          <BlurFade key={head} inView delay={0.08 * i}>
            <p className="font-medium text-fg">{head}</p>
            <p className="mt-2 text-soft">{body}</p>
          </BlurFade>
        ))}
      </div>
    </Section>
  );
}

function Download({ release }: { release: Release | null }) {
  const { download } = useI18n().t;
  const msix = release?.package === "msix";
  return (
    <Section id="download" eyebrow={download.eyebrow} title={download.title}>
      <div className="grid gap-12 lg:grid-cols-2">
        <BlurFade inView>
          {/* Without JavaScript or the feed, the link still forwards to the current download. */}
          <a
            href={release?.href ?? DOWNLOAD_FALLBACK}
            onClick={() => downloadClicked(release, "download")}
            className="inline-flex h-12 items-center rounded-full bg-fg px-6 font-semibold text-ink transition hover:opacity-85"
          >
            {release ? download.buttonVersion(release.version) : download.button}
          </a>
          {release && <p className="mt-3 text-sm text-muted">{download.released(release.version, release.date)}</p>}
          <p className="mt-1 text-sm text-muted">{download.requirements}</p>

          <h3 className="mt-10 font-medium text-fg">{download.installing}</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-soft marker:text-muted">
            {(msix ? download.msix : download.exe).map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted">{download.updates}</p>
        </BlurFade>
        {release && release.notes.length > 0 && (
          <BlurFade inView delay={0.1}>
            <div className="rounded-2xl border border-line bg-panel p-6">
              <h3 className="font-medium text-fg">{download.whatsNew(release.version)}</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-soft marker:text-muted [&_code]:text-fg [&_strong]:text-fg">
                {release.notes.map((note, i) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: note }} />
                ))}
              </ul>
            </div>
          </BlurFade>
        )}
      </div>
    </Section>
  );
}

type FaqKey = "mac" | "phone" | "annotate" | "year" | "trial" | "refund" | "computers";

function Faq() {
  const { t, prices } = useI18n();
  const { faq } = t;
  // Tracked by their English question, so the numbers add up across languages.
  const items: { key: FaqKey; q: string; a: React.ReactNode }[] = [
    {
      key: "mac",
      q: faq.mac.q,
      a: (
        <>
          {faq.mac.a}{" "}
          <a
            href="#interest"
            onClick={() => {
              track("mac_interest_clicked");
              presetInterest("interest_mac");
            }}
            className="text-accent underline underline-offset-4"
          >
            {faq.mac.link}
          </a>
          .
        </>
      ),
    },
    { key: "phone", ...faq.phone },
    { key: "annotate", ...faq.annotate },
    { key: "year", q: faq.year.q, a: faq.year.a(prices) },
    { key: "trial", ...faq.trial },
    { key: "refund", ...faq.refund },
    { key: "computers", ...faq.computers },
  ];
  return (
    <Section id="faq" eyebrow={faq.eyebrow} title={faq.title}>
      <div className="max-w-3xl divide-y divide-line border-y border-line">
        {items.map(({ key, q, a }) => (
          <details
            key={key}
            className="group py-5"
            onToggle={(e) =>
              (e.currentTarget as HTMLDetailsElement).open && track("faq_opened", { question: DICTIONARIES.en.faq[key].q })
            }
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-medium text-fg [&::-webkit-details-marker]:hidden">
              {q}
              <span className="text-muted transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-soft">{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

function Footer() {
  const { footer } = useI18n().t;
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 text-sm text-muted md:flex-row md:justify-between">
        <div className="flex items-center gap-2.5">
          <img src="/icon.svg" alt="" className="size-5" />
          <span>Mitori · <a className="hover:text-fg" href={`mailto:${CONTACT}`}>{CONTACT}</a></span>
        </div>
        <div className="max-w-xl space-y-3">
          <p>
            {footer.ffmpeg(
              <a className="underline hover:text-fg" href="https://ffmpeg.org">ffmpeg</a>,
              <a className="underline hover:text-fg" href={FFMPEG_LICENSE}>GNU GPL v3</a>,
              <a className="underline hover:text-fg" href={FFMPEG_NOTICE}>{footer.notice}</a>,
              <code>licenses</code>,
            )}
          </p>
          <VideoCredit />
        </div>
      </div>
    </footer>
  );
}
