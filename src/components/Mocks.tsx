// Stylised drawings of Mitori's screens, until real screenshots replace them.
import { cn } from "@/lib/utils";

function Window({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("dark overflow-hidden rounded-xl border border-line bg-[#101016] text-left shadow-2xl", className)}>
      <div className="flex h-8 items-center justify-between border-b border-line bg-[#0d0d12] px-3 text-[11px] text-muted">
        <span className="flex items-center gap-2">
          <img src="/icon.svg" alt="" className="size-3.5" />
          {title}
        </span>
        <span className="flex gap-3 text-zinc-600" aria-hidden>
          <span>—</span>
          <span>▢</span>
          <span>✕</span>
        </span>
      </div>
      {children}
    </div>
  );
}

const thumbs = [
  ["from-violet-700/70 to-indigo-900/60", "Semi-final", "Competition · Win, points 4–2"],
  ["from-teal-700/60 to-slate-900/60", "Open mat", "Sparring · 3 Matches"],
  ["from-rose-700/60 to-zinc-900/60", "Final", "Competition · Loss, submission"],
  ["from-amber-600/60 to-zinc-900/60", "Positional round", "Sparring · guard only"],
  ["from-sky-700/60 to-slate-900/60", "Quarter-final", "Competition · Win, submission"],
  ["from-fuchsia-700/60 to-zinc-900/60", "Tuesday class", "Sparring · To split"],
];

export function LibraryMock({ className }: { className?: string }) {
  return (
    <Window title="Mitori · Library" className={className}>
      <div className="grid grid-cols-3 gap-2.5 p-3">
        {thumbs.map(([gradient, title, meta]) => (
          <div key={title} className="overflow-hidden rounded-lg border border-line bg-panel">
            <div className={cn("relative aspect-video bg-gradient-to-br", gradient)}>
              <span className="absolute right-1.5 bottom-1.5 rounded bg-black/60 px-1 text-[9px] text-zinc-200">6:00</span>
            </div>
            <div className="p-1.5">
              <div className="truncate text-[10px] font-medium text-zinc-200">{title}</div>
              <div className="truncate text-[9px] text-muted">{meta}</div>
            </div>
          </div>
        ))}
      </div>
    </Window>
  );
}

const lanes: { name: string; color: string; spans: [number, number, string?][] }[] = [
  { name: "Position", color: "bg-violet-500/70", spans: [[0, 18, "Standing"], [18, 41, "Closed guard bottom"], [41, 63, "Half guard bottom"], [63, 100, "Mount top"]] },
  { name: "Attempts", color: "bg-teal-400/80", spans: [[22, 27, "Scissor sweep"], [47, 52, "Underhook"], [55, 61, "Old school sweep ✓"]] },
  { name: "Opponent", color: "bg-rose-400/70", spans: [[12, 16, "Single leg"], [33, 38, "Posture"]] },
  { name: "Scoring", color: "bg-amber-400/90", spans: [[61, 63, "+2"], [70, 72, "+4"]] },
  { name: "Lessons", color: "bg-sky-400/80", spans: [[30, 32, "Mistake"], [44, 46, "Did well"]] },
];

export function EditorMock({ className, wide }: { className?: string; wide?: boolean }) {
  return (
    <Window title="Mitori · Semi-final vs. Opponent" className={className}>
      <div className="grid grid-cols-[1fr_7rem] sm:grid-cols-[1fr_9rem] gap-px bg-line">
        <div className={cn("relative bg-gradient-to-br", wide ? "aspect-[21/8]" : "aspect-video")}>
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black" />
          <div className="absolute inset-0 grid place-items-center">
            <div className="h-1/2 w-2/5 rounded-[40%] bg-gradient-to-tr from-zinc-600/40 to-zinc-500/10 blur-md" />
          </div>
          <div className="absolute top-2 left-2 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[10px] text-zinc-200">03:41.12</div>
          <div className="absolute top-2 right-2 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-zinc-200">
            <span className="text-teal-300">2</span> · 0 · 0 &nbsp;|&nbsp; <span className="text-rose-300">0</span> · 1 · 0
          </div>
        </div>
        <div className="space-y-1.5 bg-[#0e0e13] p-2 text-[10px]">
          <div className="text-muted">Quick keys</div>
          {[["A", "Attempt"], ["S", "Scoring"], ["L", "Lesson"], ["P", "Position"], ["←→", "One frame"]].map(([key, what]) => (
            <div key={key} className="flex items-center gap-1.5 text-zinc-300">
              <kbd className="min-w-5 rounded border border-line bg-panel px-1 text-center font-mono text-[9px]">{key}</kbd>
              {what}
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-1 p-2.5">
        {lanes.map((lane) => (
          <div key={lane.name} className="flex items-center gap-2">
            <span className="w-14 shrink-0 text-[9px] text-muted">{lane.name}</span>
            <div className="relative h-4 flex-1 rounded bg-white/[0.03]">
              {lane.spans.map(([from, to, label]) => (
                <div
                  key={from}
                  className={cn("absolute top-0 h-full overflow-hidden rounded-sm px-1 text-[8px] leading-4 whitespace-nowrap text-black/80", lane.color)}
                  style={{ left: `${from}%`, width: `${to - from}%` }}
                >
                  {label}
                </div>
              ))}
              {lane.name === "Position" && <div className="absolute -top-1 -bottom-[5.5rem] left-[43%] w-px bg-white/80" />}
            </div>
          </div>
        ))}
      </div>
    </Window>
  );
}

const techniques: [string, number, number][] = [
  ["Scissor sweep", 62, 13],
  ["Knee cut pass", 48, 21],
  ["Armbar from guard", 31, 16],
  ["Single leg", 22, 9],
];

export function AnalyticsMock({ className }: { className?: string }) {
  return (
    <Window title="Mitori · Analytics" className={className}>
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_11rem] gap-3 p-3">
        <div>
          <div className="mb-2 text-[11px] font-semibold text-zinc-200">Technique success, my Attempts</div>
          <div className="space-y-2">
            {techniques.map(([name, rate, tries]) => (
              <div key={name}>
                <div className="flex justify-between text-[10px] text-zinc-300">
                  <span>{name}</span>
                  <span className="text-muted">
                    {rate}% of {tries} <span className="text-accent">▶ play</span>
                  </span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-white/5">
                  <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-teal-400" style={{ width: `${rate}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-line bg-panel p-2">
          <div className="mb-1.5 text-[11px] font-semibold text-zinc-200">Work on</div>
          <div className="text-[9px] tracking-wide text-muted uppercase">To fix</div>
          <ul className="mt-1 mb-2 space-y-1 text-[10px] text-zinc-300">
            <li>1. Knee shield collapses under pressure <span className="text-muted">· 5</span></li>
            <li>2. Late hip escape from side control <span className="text-muted">· 3</span></li>
          </ul>
          <div className="text-[9px] tracking-wide text-muted uppercase">To expand</div>
          <ul className="mt-1 space-y-1 text-[10px] text-zinc-300">
            <li>1. Back takes from half guard <span className="text-muted">· 4</span></li>
          </ul>
        </div>
      </div>
    </Window>
  );
}
