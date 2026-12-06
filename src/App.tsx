import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { MagicCard } from "@/components/magicui/magic-card";
import { ShineBorder } from "@/components/magicui/shine-border";
import { AppScreenshot, LiveDemo, VideoCredit } from "@/components/AppDemo";
import { InterestForm, presetInterest } from "@/components/Interest";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { track } from "@/lib/analytics";
import { buyPrice, CHECKOUT_URL, CONTACT, currency, FOUNDER_LIMIT, FOUNDER_OPEN, price, taxNote } from "@/lib/offer";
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

function BuyButton({ placement, className }: { placement: string; className?: string }) {
  return (
    <a
      href={CHECKOUT_URL}
      onClick={() => track("buy_clicked", { placement, currency, price: buyPrice })}
      className={cn(
        "inline-flex h-12 items-center justify-center rounded-full border border-fg/15 bg-fg/5 px-6 font-semibold text-fg transition hover:border-accent hover:bg-accent/10",
        className,
      )}
    >
      Buy for {buyPrice}
    </a>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/70 backdrop-blur-lg">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2.5 font-semibold text-fg">
          <img src="/icon.svg" alt="" className="size-7" />
          Mitori
        </a>
        <div className="flex items-center gap-1 text-sm text-soft sm:gap-6">
          <a className="hidden hover:text-fg sm:inline" href="#how">How it works</a>
          <a className="hidden hover:text-fg md:inline" href="#demo">Try it</a>
          <a className="hidden hover:text-fg sm:inline" href="#pricing">Pricing</a>
          <a className="hidden hover:text-fg sm:inline" href="#faq">FAQ</a>
          <a className="rounded-full border border-line px-4 py-1.5 text-fg hover:border-accent" href="#download">
            Download
          </a>
          <ThemeSwitch className="ml-2" />
        </div>
      </nav>
    </header>
  );
}

function Hero({ release }: { release: Release | null }) {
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
                ✦ Founder price {price.founder} for the first {FOUNDER_LIMIT} buyers
              </AnimatedShinyText>
            </a>
          </BlurFade>
        )}
        <BlurFade delay={0.12}>
          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-balance text-fg sm:text-7xl">
            Study your recorded Matches.
          </h1>
        </BlurFade>
        <BlurFade delay={0.2}>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-pretty text-soft sm:text-xl">
            Mitori is a Windows app for Jiu-Jitsu and grappling athletes. Mark what happened, see what works for you,
            and keep a short list of what to work on. <span className="text-fg">Your videos stay on your computer.</span>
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
              Download the free 7-day trial
            </ShimmerButton>
            <BuyButton placement="hero" />
          </div>
          <p className="mt-5 text-sm text-muted">
            Windows 10 and 11.{" "}
            {FOUNDER_OPEN ? `${price.founder} for the first ${FOUNDER_LIMIT} buyers, then ${price.licence}.` : `${price.licence} once.`} 30-day refund.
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
  const lines = [
    ["Footage piles up on your phone.", "Every competition and open mat, filed between holiday photos, rarely watched twice."],
    ["Rewatching leaves no record.", "You notice something, nod, and a week later it's gone."],
    ["You can't say what works.", "Which techniques actually land for you? What keeps happening to you? Nobody can answer from memory."],
  ];
  return (
    <Section eyebrow="The problem" title="You film your Matches. Then what?">
      <div className="grid gap-6 md:grid-cols-3">
        {lines.map(([head, body], i) => (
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
  const steps = [
    { n: "1", title: "Drag in your videos", body: "Phone or camera footage, as it is. Mitori makes it frame-accurate to scrub, and splits a long recording into its Matches.", mock: <AppScreenshot screen="library" /> },
    { n: "2", title: "Annotate a Match", body: "Frame by frame, one key per event: Positions, Attempts and the Opponent's Responses, Scoring events, and Lessons on your own performance.", mock: <AppScreenshot screen="editor" /> },
    { n: "3", title: "See what works, and what to work on", body: "Analytics and the Work-on list. Every number plays the moments behind it, so you never have to trust a percentage blind.", mock: <AppScreenshot screen="analytics" /> },
  ];
  return (
    <Section id="how" eyebrow="How it works" title="Three steps from a video to a plan.">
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
  return (
    <Section id="demo" eyebrow="Try it" title="Click around the real app.">
      <BlurFade inView>
        <LiveDemo
          buyHref={CHECKOUT_URL}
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
  const features = [
    ["Positions and Techniques, ready to use", "A seeded tree of Positions from your perspective and a list of Techniques. Rename, add or archive anything."],
    ["Attempts and Responses", "Who tried what, when, and how it turned out: failed, achieved, or led into the next Attempt."],
    ["Scoring with suggested points", "Points, advantages and penalties under your Ruleset, with a live Scoreboard. Mark what was deserved as well as what was awarded."],
    ["Lessons filed under Themes", "Mistakes, Opportunities and things you did well, gathered into recurring Themes that become your Work-on list."],
    ["Opponents and belts over time", "Your record against each training partner and competitor, with their belt at the time of each Match."],
    ["Sparring and Competition", "Split a long open-mat recording into Matches; give competition Matches their Event and result."],
  ];
  return (
    <Section eyebrow="Built for grappling" title="Speaks Jiu-Jitsu, not generic video.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(([head, body], i) => (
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
  const points = [
    "Every feature, no tiers",
    "12 months of updates, major ones included",
    "Up to 3 Windows computers",
    "7-day free trial",
    "30-day refund, no questions",
    "Keep the version you have forever",
  ];
  return (
    <Section id="pricing" eyebrow="Pricing" title="Pay once. Keep it.">
      <div className="grid items-start gap-12 lg:grid-cols-2">
        <BlurFade inView>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-panel p-8">
            <ShineBorder shineColor={["var(--color-accent)", "var(--second)", "var(--color-accent)"]} borderWidth={1.5} duration={12} />
            <p className="font-medium text-body">Mitori licence</p>
            {FOUNDER_OPEN ? (
              <>
                <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-6xl font-semibold tracking-tight text-fg">{price.founder}</span>
                  <s className="text-3xl font-medium text-muted decoration-rose-400/80 decoration-2">{price.licence}</s>
                  <span className="text-muted">once, {taxNote}</span>
                </p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1 text-sm font-medium text-accent">
                  Founder price for the first {FOUNDER_LIMIT} buyers, then {price.licence}
                </p>
              </>
            ) : (
              <p className="mt-4 flex items-baseline gap-2">
                <span className="text-6xl font-semibold tracking-tight text-fg">{price.licence}</span>
                <span className="text-muted">once, {taxNote}</span>
              </p>
            )}
            <ul className="mt-6 space-y-3">
              {points.map((point) => (
                <li key={point} className="flex gap-3 text-body">
                  <span className="text-emerald-600 dark:text-teal-300">✓</span>
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-5 text-sm text-muted">
              After 12 months, keep using what you have. Renewing for 12 more months of updates is optional and costs{" "}
              {price.renewal} ({price.founderRenewal} for founders), however long you wait.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <BuyButton placement="pricing" className="border-transparent bg-accent-strong text-white hover:bg-accent" />
              <a
                href="#download"
                className="inline-flex h-12 items-center justify-center rounded-full px-6 font-medium text-body hover:text-fg"
              >
                Try it free first
              </a>
            </div>
          </div>
        </BlurFade>
        <BlurFade inView delay={0.1}>
          <div id="interest" className="scroll-mt-24">
            <h3 className="text-2xl font-semibold text-fg">Also interested?</h3>
            <p className="mt-2 mb-6 text-soft">
              We're deciding what to build next. Tick what you'd use, and leave an email if you want to hear when it's ready.
            </p>
            <InterestForm />
          </div>
        </BlurFade>
      </div>
    </Section>
  );
}

function Privacy() {
  const points = [
    ["Local only", "Your videos never leave your computer. Nothing is uploaded."],
    ["No account", "No sign-up to use the app. A licence key is all it needs."],
    ["Your Library is a folder you own", "Matches, notes and videos stay readable, licence or not. Your data is never locked."],
  ];
  return (
    <Section eyebrow="Privacy" title="Your footage stays yours.">
      <div className="grid gap-8 md:grid-cols-3">
        {points.map(([head, body], i) => (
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
  const msix = release?.package === "msix";
  return (
    <Section id="download" eyebrow="Download" title="Try Mitori free for 7 days.">
      <div className="grid gap-12 lg:grid-cols-2">
        <BlurFade inView>
          {/* Without JavaScript or the feed, the link still forwards to the current download. */}
          <a
            href={release?.href ?? DOWNLOAD_FALLBACK}
            onClick={() => downloadClicked(release, "download")}
            className="inline-flex h-12 items-center rounded-full bg-fg px-6 font-semibold text-ink transition hover:opacity-85"
          >
            {release ? `Download Mitori ${release.version} for Windows` : "Download for Windows"}
          </a>
          {release && <p className="mt-3 text-sm text-muted">Version {release.version}, released {release.date}.</p>}
          <p className="mt-1 text-sm text-muted">Windows 10 (version 2004 or newer) or Windows 11.</p>

          <h3 className="mt-10 font-medium text-fg">Installing</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-soft marker:text-muted">
            {msix ? (
              <>
                <li>Your browser downloads <code className="text-fg">Mitori.appinstaller</code>. Open it.</li>
                <li>Windows shows Mitori's publisher: choose <strong className="text-fg">Install</strong>.</li>
                <li>Mitori starts and asks where to keep your Library of videos.</li>
              </>
            ) : (
              <>
                <li>Your browser downloads Mitori's installer. Open it.</li>
                <li>
                  Mitori is not signed yet, so Windows may say it protected your PC: choose{" "}
                  <strong className="text-fg">More info</strong>, then <strong className="text-fg">Run anyway</strong>.
                </li>
                <li>Mitori installs, starts, and asks where to keep your Library of videos.</li>
              </>
            )}
          </ol>
          <p className="mt-4 text-sm text-muted">Mitori updates itself: when a new version is ready, it asks before installing it.</p>
        </BlurFade>
        {release && release.notes.length > 0 && (
          <BlurFade inView delay={0.1}>
            <div className="rounded-2xl border border-line bg-panel p-6">
              <h3 className="font-medium text-fg">What's new in {release.version}</h3>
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

function Faq() {
  const items: { q: string; a: React.ReactNode }[] = [
    {
      q: "Is there a Mac version?",
      a: (
        <>
          Not yet, Mitori is Windows only for now.{" "}
          <a
            href="#interest"
            onClick={() => {
              track("mac_interest_clicked");
              presetInterest("interest_mac");
            }}
            className="text-accent underline underline-offset-4"
          >
            Tell me when it's on Mac
          </a>
          .
        </>
      ),
    },
    {
      q: "Does it run on my phone?",
      a: "No, Mitori is a desktop app. Film on your phone as usual, copy the videos to your PC and drag them in.",
    },
    {
      q: "Do I need to annotate everything?",
      a: "No. Mark as much or as little as you like. A few Lessons per Match already build your Work-on list; Positions and Attempts add the Analytics when you want them.",
    },
    {
      q: "What happens after a year?",
      a: `Mitori keeps working, along with any update released before your 12 months ended. To get newer versions, renew for ${price.renewal} (${price.founderRenewal} for founders). It costs the same however long you wait.`,
    },
    {
      q: "What happens after the 7-day trial?",
      a: "Your Library becomes read-only: you can still open, watch and review every Match, but not add or edit until you buy a licence.",
    },
    { q: "Can I get a refund?", a: "Yes, within 30 days of buying, no questions asked." },
    { q: "How many computers can I use it on?", a: "Up to 3 Windows computers, for one person. Moving to a new computer frees a slot." },
  ];
  return (
    <Section id="faq" eyebrow="FAQ" title="Questions">
      <div className="max-w-3xl divide-y divide-line border-y border-line">
        {items.map(({ q, a }) => (
          <details
            key={q}
            className="group py-5"
            onToggle={(e) => (e.currentTarget as HTMLDetailsElement).open && track("faq_opened", { question: q })}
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
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 text-sm text-muted md:flex-row md:justify-between">
        <div className="flex items-center gap-2.5">
          <img src="/icon.svg" alt="" className="size-5" />
          <span>Mitori · <a className="hover:text-fg" href={`mailto:${CONTACT}`}>{CONTACT}</a></span>
        </div>
        <div className="max-w-xl space-y-3">
          <p>
            Mitori includes <a className="underline hover:text-fg" href="https://ffmpeg.org">ffmpeg</a> under the{" "}
            <a className="underline hover:text-fg" href={FFMPEG_LICENSE}>GNU GPL v3</a>. Where to get its complete source is in{" "}
            <a className="underline hover:text-fg" href={FFMPEG_NOTICE}>this notice</a>, also in the{" "}
            <code>licenses</code> folder of the installed app.
          </p>
          <VideoCredit />
        </div>
      </div>
    </footer>
  );
}
