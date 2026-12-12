// English, the source. German and pt-BR are typed against this dictionary, so a
// missing or extra key fails `npm run build`. Their words follow the app
// repository's docs/translating.md.
import type { ReactNode } from "react";
import type { Prices } from "@/lib/offer";
import { B, Code } from "./markup";

export const en = {
  meta: {
    home: {
      title: "Mitori: study your recorded grappling Matches",
      description:
        "Mitori is a desktop app for Jiu-Jitsu and grappling athletes: mark what happened in your recorded Matches, see what works for you, and keep a short list of what to work on. Your videos stay on your computer.",
      ogTitle: "Mitori: study your recorded Matches",
      ogDescription:
        "Mark what happened, see what works, keep a short list of what to work on. A desktop app for grapplers. Your videos stay on your computer.",
    },
    thanks: {
      title: "Thank you for buying Mitori",
      description: "How to activate your Mitori licence key.",
      ogTitle: "Thank you for buying Mitori",
      ogDescription: "How to activate your Mitori licence key.",
    },
  },
  language: {
    switchLabel: "Language",
    /** Shown in the hint's own language, inviting the visitor to this page's version. */
    hint: "Mitori is also available in English.",
    hintAction: "Read in English",
    dismiss: "Dismiss",
  },
  theme: {
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
    light: "Light theme",
    dark: "Dark theme",
  },
  nav: { how: "How it works", demo: "Try it", pricing: "Pricing", faq: "FAQ", download: "Download" },
  buy: (price: string) => `Buy for ${price}`,
  hero: {
    founderBadge: (founder: string, limit: number) => `✦ Founder price ${founder} for the first ${limit} buyers`,
    title: "Study your recorded Matches.",
    lead: "Mitori is a desktop app for Jiu-Jitsu and grappling athletes. Mark what happened, see what works for you, and keep a short list of what to work on.",
    leadStrong: "Your videos stay on your computer.",
    trial: "Download the free 7-day trial",
    smallFounder: (p: Prices, limit: number) => `Windows, plus macOS and Linux previews when available. ${p.founder} for the first ${limit} buyers, then ${p.licence}. 30-day refund.`,
    small: (p: Prices) => `Windows, plus macOS and Linux previews when available. ${p.licence} once. 30-day refund.`,
  },
  problem: {
    eyebrow: "The problem",
    title: "You film your Matches. Then what?",
    lines: [
      { head: "Footage piles up on your phone.", body: "Every competition and open mat, filed between holiday photos, rarely watched twice." },
      { head: "Rewatching leaves no record.", body: "You notice something, nod, and a week later it's gone." },
      { head: "You can't say what works.", body: "Which techniques actually land for you? What keeps happening to you? Nobody can answer from memory." },
    ],
  },
  how: {
    eyebrow: "How it works",
    title: "Three steps from a video to a plan.",
    steps: {
      import: {
        title: "Drag in your videos",
        body: "Phone or camera footage, as it is. Mitori makes it frame-accurate to scrub, and splits a long recording into its Matches.",
      },
      annotate: {
        title: "Annotate a Match",
        body: "Frame by frame, one key per event: Positions, Attempts and the Opponent's Responses, Scoring events, and Lessons on your own performance.",
      },
      review: {
        title: "See what works, and what to work on",
        body: "Analytics and the Work-on list. Every number plays the moments behind it, so you never have to trust a percentage blind.",
      },
    },
  },
  tryIt: { eyebrow: "Try it", title: "Click around the real app." },
  demo: {
    screens: {
      library: { tab: "Library", alt: "Mitori's Library: a list of Matches with date, Opponent, Event and result" },
      editor: { tab: "Match editor", alt: "Mitori's Match editor: the video, a scoreboard, and a timeline of Positions, Attempts, Score and Lessons" },
      analytics: { tab: "Analytics", alt: "Mitori's Analytics overview: win rate, record by method, points and Matches per month" },
      workOn: { tab: "Work-on", alt: "Mitori's Work-on list: Themes to fix and to expand" },
    },
    tabsLabel: "Screens",
    frameTitle: "Mitori, running in your browser",
    windowTitle: "Demo Library",
    starting: "Starting Mitori…",
    start: "▶ Try it live in your browser",
    notices: {
      import: "Importing your own videos needs the desktop app. Try it with your footage in the free 7-day trial.",
      buy: "This is the demo in your browser. Buying is on this page.",
      relink: "In the desktop app your videos stay on your computer. The demo has nothing to relink.",
      folder: "In the desktop app your Library is a folder on your computer. The demo keeps it in this tab until you reload.",
      licence: "Licence keys are entered in the desktop app.",
    },
    buy: "Buy Mitori",
    trial: "Download the free trial",
    dismiss: "Dismiss",
    live: "This is the real app, with a made-up Library. Scrub, add Attempts, open Analytics: your changes last until you reload. Nothing is sent anywhere.",
    idle: "The real app, with a made-up Library. On a computer you can open it right here, no download needed.",
  },
  credit: {
    before: "Match video:",
    by: "by Josh's Active Adventures, under",
    after: "cropped, scaled and re-encoded without sound. Its annotations are real; the other Matches and all names are made up.",
  },
  features: {
    eyebrow: "Built for grappling",
    title: "Speaks Jiu-Jitsu, not generic video.",
    items: [
      { head: "Positions and Techniques, ready to use", body: "A seeded tree of Positions from your perspective and a list of Techniques. Rename, add or archive anything." },
      { head: "Attempts and Responses", body: "Who tried what, when, and how it turned out: failed, achieved, or led into the next Attempt." },
      { head: "Scoring with suggested points", body: "Points, advantages and penalties under your Ruleset, with a live Scoreboard. Mark what was deserved as well as what was awarded." },
      { head: "Lessons filed under Themes", body: "Mistakes, Opportunities and things you did well, gathered into recurring Themes that become your Work-on list." },
      { head: "Opponents and belts over time", body: "Your record against each training partner and competitor, with their belt at the time of each Match." },
      { head: "Sparring and Competition", body: "Split a long open-mat recording into Matches; give competition Matches their Event and result." },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Pay once. Keep it.",
    product: "Mitori licence",
    once: (taxNote: string) => `once, ${taxNote}`,
    taxNote: { EUR: "incl. VAT", USD: "plus sales tax where it applies" },
    founder: (p: Prices, limit: number) => `Founder price for the first ${limit} buyers, then ${p.licence}`,
    points: [
      "Every feature, no tiers",
      "12 months of updates, major ones included",
      "3 Activations shared across Windows, macOS and Linux",
      "7-day Trial per operating-system installation",
      "30-day refund, no questions",
      "Keep the version you have forever",
    ],
    renewal: (p: Prices) =>
      `After 12 months, keep using what you have. Renewing for 12 more months of updates is optional and costs ${p.renewal} (${p.founderRenewal} for founders), however long you wait.`,
    tryFirst: "Try it free first",
    interestTitle: "Also interested?",
    interestLead: "We're deciding what to build next. Tick what you'd use, and leave an email if you want to hear when it's ready.",
  },
  interest: {
    options: {
      interest_coach_review: "Have a black belt review one of my Matches in Mitori",
      interest_annotation_pack: "Annotated top-level Matches for one guard",
      interest_coach_licence: "I coach and want to review my students' Matches",
      interest_mac: "Tell me when the Mac preview is verified",
    },
    call: "I'm up for a 20-minute call about how I study my Matches",
    email: "Email",
    placeholder: "you@example.com",
    placeholderOptional: "you@example.com (optional)",
    send: "Send",
    thanks: "Thank you, that helps decide what comes next.",
    blocked: (email: ReactNode) => <>Your browser blocked this from reaching us (often an ad blocker). Please email {email} instead.</>,
  },
  privacy: {
    eyebrow: "Privacy",
    title: "Your footage stays yours.",
    points: [
      { head: "Local only", body: "Your videos never leave your computer. Nothing is uploaded." },
      { head: "No account", body: "No sign-up to use the app. A licence key is all it needs." },
      { head: "Your Library is a folder you own", body: "Matches, notes and videos stay readable, licence or not. Your data is never locked." },
    ],
  },
  download: {
    eyebrow: "Download",
    title: "Try Mitori free for 7 days.",
    platformLabel: "Operating system",
    platforms: { windows: "Windows", macos: "macOS · Apple Silicon", linux: "Linux · x86_64" },
    button: (platform: string) => `Download for ${platform}`,
    buttonVersion: (version: string, platform: string) => `Download Mitori ${version} for ${platform}`,
    unavailable: "This platform's download is currently unavailable. Please try again later.",
    released: (version: string, date: string) => `Version ${version}, released ${date}.`,
    requirements: {
      windows: "Windows 10 (version 2004 or newer) or Windows 11.",
      macos: "Apple Silicon Macs, provisionally macOS 13.3 or later. Intel Macs are not included.",
      linux: "x86_64. Initial targets: Ubuntu 24.04 and 26.04; other distributions are best effort.",
    },
    preview: "Preview",
    previewNotes: {
      macos: "Unverified preview. We have not yet tested on a Mac. Installation, playback and updates may have bugs.",
      linux: "Native installation, playback and updates are still being verified for the initial target systems.",
    },
    dmg: [
      <>Open the DMG and drag Mitori into Applications.</>,
      <>Open Mitori. If macOS blocks it, review the warning and approve it in <B>System Settings → Privacy &amp; Security → Open Anyway</B>.</>,
      <>The preview is ad-hoc signed, without Apple notarisation. Mitori then asks where to keep your Library.</>,
    ],
    appimage: [
      <>Save the AppImage in a folder you can write to, so Mitori can install its updates there.</>,
      <>In the file's properties, allow executing it as a program, then open it.</>,
      <>If your system requires FUSE, install its FUSE 2 compatibility package (<Code>libfuse2t64</Code> on Ubuntu 24.04). Mitori then asks where to keep your Library.</>,
    ],
    libraryTransfer: "Moving your Library? Finish or cancel all imports, close Mitori, then copy the entire Library folder. The receiving app must understand that Library version; update it if asked.",
    installing: "Installing",
    msix: [
      <>Your browser downloads <Code>Mitori.appinstaller</Code>. Open it.</>,
      <>Windows shows Mitori's publisher: choose <B>Install</B>.</>,
      <>Mitori starts and asks where to keep your Library of videos.</>,
    ],
    exe: [
      <>Your browser downloads Mitori's installer. Open it.</>,
      <>Mitori is not signed yet, so Windows may say it protected your PC: choose <B>More info</B>, then <B>Run anyway</B>.</>,
      <>Mitori installs, starts, and asks where to keep your Library of videos.</>,
    ],
    updates: "Mitori updates itself: when a new version is ready, it asks before installing it.",
    whatsNew: (version: string) => `What's new in ${version}`,
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions",
    mac: {
      q: "Does Mitori run on macOS and Linux?",
      a: "Apple Silicon macOS and x86_64 Linux previews appear in Downloads when their packages are available. They remain previews until native verification is complete.",
      link: "See platform downloads",
    },
    phone: {
      q: "Does it run on my phone?",
      a: "No, Mitori is a desktop app. Film on your phone as usual, copy the videos to your PC and drag them in.",
    },
    annotate: {
      q: "Do I need to annotate everything?",
      a: "No. Mark as much or as little as you like. A few Lessons per Match already build your Work-on list; Positions and Attempts add the Analytics when you want them.",
    },
    year: {
      q: "What happens after a year?",
      a: (p: Prices) =>
        `Mitori keeps working, along with any update released before your 12 months ended. To get newer versions, renew for ${p.renewal} (${p.founderRenewal} for founders). It costs the same however long you wait.`,
    },
    trial: {
      q: "What happens after the 7-day trial?",
      a: "Your Library becomes read-only: you can still open, watch and review every Match, but not add or edit until you buy a licence.",
    },
    refund: { q: "Can I get a refund?", a: "Yes, within 30 days of buying, no questions asked." },
    computers: { q: "How many installations can I activate?", a: "Three OS installations in total across Windows, macOS and Linux, for one person. Dual boot uses two Activations. Deactivate an old Activation to free its place." },
  },
  footer: {
    ffmpeg: (ffmpeg: ReactNode, licence: ReactNode, notice: ReactNode, folder: ReactNode) => (
      <>
        Mitori includes {ffmpeg} under the {licence}. Where to get its complete source is in {notice}, also in the {folder} folder of
        the installed app.
      </>
    ),
    notice: "this notice",
  },
  thanks: {
    title: "Thank you for buying Mitori.",
    lead: "You're one of the first. Here's how to activate it.",
    steps: [
      <>Your licence key is in the email from Polar (check spam if it isn't there in a few minutes).</>,
      <>Download and install Mitori, if you haven't already.</>,
      <>
        In Mitori, open <B>Settings</B>, then <B>Licence</B>, paste the key and choose <B>Activate</B>. Mitori is unlocked straight
        away.
      </>,
    ],
    help: (email: ReactNode) => (
      <>
        Your key has three Activations shared across Windows, macOS and Linux. Each OS installation counts separately, including
        dual boot. Deactivate an old Activation in Settings or Polar's customer portal (linked in the same email) to free its
        place. Anything wrong? Write to {email}.
      </>
    ),
  },
};

export type Dictionary = typeof en;
