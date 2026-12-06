// The real app: screenshots of it, and the app itself running in the browser
// (public/demo/, built from the app with `npm run build:demo`). The demo keeps a
// seeded Library in memory; nothing leaves the visitor's browser.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** The demo's fixed size: the app's layout at a typical laptop window. */
const APP_WIDTH = 1280;
const APP_HEIGHT = 800;

export const SCREENS = {
  library: { title: "Library", alt: "Mitori's Library: a list of Matches with date, Opponent, Event and result", src: "/screens/library.webp", route: "#/" },
  editor: { title: "1st Round", alt: "Mitori's Match editor: the video, a scoreboard, and a timeline of Positions, Attempts, Score and Lessons", src: "/screens/editor.webp", route: "#/matches/15" },
  analytics: { title: "Analytics", alt: "Mitori's Analytics overview: win rate, record by method, points and Matches per month", src: "/screens/analytics.webp", route: "#/analytics" },
  workOn: { title: "Work-on", alt: "Mitori's Work-on list: Themes to fix and to expand", src: "/screens/work-on.webp", route: "#/work-on" },
} as const;
type Screen = keyof typeof SCREENS;

function AppWindow({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-line bg-white text-left shadow-2xl", className)}>
      <div className="flex h-8 items-center justify-between border-b border-zinc-200 bg-zinc-50 px-3 text-[11px] text-zinc-500">
        <span className="flex items-center gap-2">
          <img src="/icon.svg" alt="" className="size-3.5" />
          Mitori · {title}
        </span>
        <span className="flex gap-3 text-zinc-400" aria-hidden>
          <span>—</span>
          <span>▢</span>
          <span>✕</span>
        </span>
      </div>
      {children}
    </div>
  );
}

/** The match in the demo and the screenshots is CC BY: this credit must stay wherever they appear. */
export function VideoCredit({ className }: { className?: string }) {
  return (
    <p className={className}>
      Match video:{" "}
      <a className="underline hover:text-fg" href="https://youtu.be/851V3cmB7i0">
        "2021 BJJ NAGA Tournament, Best Match"
      </a>{" "}
      by Josh's Active Adventures, under{" "}
      <a className="underline hover:text-fg" href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>, cropped,
      scaled and re-encoded without sound. Its annotations are real; the other Matches and all names are made up.
    </p>
  );
}

/** A screenshot of the app in its window. */
export function AppScreenshot({ screen, className, eager }: { screen: Screen; className?: string; eager?: boolean }) {
  const { title, alt, src } = SCREENS[screen];
  return (
    <AppWindow title={title} className={className}>
      <img
        src={src}
        alt={alt}
        width={APP_WIDTH}
        height={APP_HEIGHT}
        loading={eager ? "eager" : "lazy"}
        className="block aspect-[16/10] w-full"
      />
    </AppWindow>
  );
}

type Notice = "import" | "buy" | "relink" | "folder" | "licence";
const NOTICES: Record<Notice, string> = {
  import: "Importing your own videos needs the Windows app. Try it with your footage in the free 7-day trial.",
  buy: "This is the demo in your browser. Buying is on this page.",
  relink: "In the Windows app your videos stay on your computer. The demo has nothing to relink.",
  folder: "In the Windows app your Library is a folder on your computer. The demo keeps it in this tab until you reload.",
  licence: "Licence keys are entered in the Windows app.",
};

/** The app at its own size, scaled to fit the column. */
function ScaledFrame({ route, onLoad }: { route: string; onLoad: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const element = box.current!;
    const fit = () => setScale(element.clientWidth / APP_WIDTH);
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Switch screens inside the running demo, keeping what the visitor changed.
  // The first route is in `src`; later ones change only the hash, so no reload.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const inner = frame.current?.contentWindow;
    if (inner && inner.location.hash !== route) inner.location.hash = route;
  }, [route]);

  return (
    <div ref={box} className="relative w-full overflow-hidden" style={{ height: APP_HEIGHT * scale }}>
      <iframe
        ref={frame}
        title="Mitori, running in your browser"
        src={`/demo/${route}`}
        onLoad={onLoad}
        className="absolute top-0 left-0 origin-top-left border-0 bg-white"
        style={{ width: APP_WIDTH, height: APP_HEIGHT, transform: `scale(${scale})` }}
      />
    </div>
  );
}

/** Screenshots that turn into the real app on request. */
export function LiveDemo({ onDownload, buyHref }: { onDownload: () => void; buyHref: string }) {
  const [screen, setScreen] = useState<Screen>("editor");
  const [live, setLive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);

  useEffect(() => {
    const listen = (event: MessageEvent) => {
      if (event.origin !== location.origin || event.data?.source !== "mitori-demo") return;
      const kind = event.data.notice as Notice;
      if (!(kind in NOTICES)) return;
      setNotice(kind);
      track("demo_notice", { notice: kind });
    };
    window.addEventListener("message", listen);
    return () => window.removeEventListener("message", listen);
  }, []);

  function start() {
    setLive(true);
    track("demo_opened", { screen });
  }

  return (
    <div>
      <div role="tablist" aria-label="Screens" className="mb-4 flex flex-wrap gap-2">
        {(Object.keys(SCREENS) as Screen[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={screen === key}
            onClick={() => {
              setScreen(key);
              track("demo_screen", { screen: key, live });
            }}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition",
              screen === key ? "border-accent bg-accent/10 text-fg" : "border-line text-soft hover:text-fg",
            )}
          >
            {key === "editor" ? "Match editor" : SCREENS[key].title}
          </button>
        ))}
      </div>

      <div className="relative">
        {live ? (
          <AppWindow title="Demo Library">
            <div className="relative">
              <ScaledFrame route={SCREENS[screen].route} onLoad={() => setLoaded(true)} />
              {!loaded && (
                <div className="absolute inset-0 grid place-items-center bg-white text-sm text-zinc-500">Starting Mitori…</div>
              )}
            </div>
          </AppWindow>
        ) : (
          <>
            <AppScreenshot screen={screen} />
            <div className="absolute inset-x-0 top-8 bottom-0 hidden place-items-center bg-black/0 transition hover:bg-black/25 md:grid">
              <button
                type="button"
                onClick={start}
                className="rounded-full bg-fg px-6 py-3 font-semibold text-ink shadow-xl transition hover:opacity-90"
              >
                ▶ Try it live in your browser
              </button>
            </div>
          </>
        )}
      </div>

      {notice ? (
        <div role="status" className="mt-4 flex flex-col gap-3 rounded-2xl border border-line bg-panel p-4 text-sm text-body sm:flex-row sm:items-center sm:justify-between">
          <p>{NOTICES[notice]}</p>
          <div className="flex shrink-0 gap-2">
            {notice === "buy" ? (
              <a href={buyHref} className="rounded-full bg-accent-strong px-4 py-2 font-semibold text-white hover:bg-accent">
                Buy Mitori
              </a>
            ) : (
              <button type="button" onClick={onDownload} className="rounded-full bg-fg px-4 py-2 font-semibold text-ink hover:opacity-85">
                Download the free trial
              </button>
            )}
            <button type="button" onClick={() => setNotice(null)} className="rounded-full px-3 py-2 text-muted hover:text-fg" aria-label="Dismiss">
              ✕
            </button>
          </div>
        </div>
      ) : (
        <p className="mt-4 text-sm text-muted">
          {live
            ? "This is the real app, with a made-up Library. Scrub, add Attempts, open Analytics: your changes last until you reload. Nothing is sent anywhere."
            : "The real app, with a made-up Library. On a computer you can open it right here, no download needed."}
        </p>
      )}
      <VideoCredit className="mt-2 text-xs text-muted" />
    </div>
  );
}
