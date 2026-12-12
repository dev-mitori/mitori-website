# getmitori.com

Mitori's website: a one-page landing page that sells the licence, built with Vite, React, Tailwind CSS and [Magic UI](https://magicui.design) components, deployed to GitHub Pages at https://getmitori.com by `.github/workflows/deploy.yml` on every push to `main`. In the repository's Pages settings, *Source* must be **GitHub Actions**.

```sh
npm ci
npm run dev       # http://localhost:5173
npm run build     # into dist/: typecheck, bundle, then prerender every page in every language
```

## Languages

The site speaks English (`/`), German (`/de/`) and Brazilian Portuguese (`/pt-br/`), with the thanks page at `thanks/` under each. `npm run build` bundles the browser code once, then renders each page in each language to static HTML (`src/prerender.tsx`, written into `dist/` by `scripts/prerender.mjs`): its own `<html lang>`, title, description, Open Graph text, canonical URL and `hreflang` alternates (`x-default` is the English page), and the page's text in `#root`, so search engines read it without JavaScript. In the browser the page reads its language from the path and renders afresh over that markup. `npm run dev` serves `/de/` and `/pt-br/` too.

- **Text** lives in `src/i18n/en.tsx` (the source), `de.tsx` and `pt-br.tsx`. The German and pt-BR dictionaries are typed against the English one, so a missing or extra key fails `npm run build`. Use the canonical words and rules of the app repository's `docs/translating.md`: *du* and English BJJ terms in German, *você* and academy terms in pt-BR. pt-BR is beta until a Brazilian practitioner has reviewed it.
- **Switcher and hint.** The header's switcher links to the same page in the other languages, keeping the place on it. There is no redirect: when the browser's language is another of the three, a small hint suggests that page, in that language. Dismissing it, or picking a language, is kept in `localStorage` (`language-hint`).
- **Prices** keep their amount and currency on every page and are written the page language's way (€49, 49 €, € 49).
- **Screenshots and demo** per language: `src/lib/media.ts` says where each language finds them. The screenshots are taken in each language: English in `public/screens/`, German in `public/screens/de/`, pt-BR in `public/screens/pt-br/`. One demo build in `public/demo/` serves every language, asked for with `?lang=` (`/demo/?lang=en`, `?lang=de`, `?lang=pt-br`); without it the demo would follow the browser's language.
- **Release notes** on the Download section come from the feed's `## Deutsch` or `## Português` section on those pages, and the English part otherwise.

The page follows the outline in the "Mitori offer and price proposal" doc, selling right away instead of a waitlist: hero with the free trial download and Buy at the founder price, the problem, how it works, built for grappling, pricing with an "Also interested?" form, privacy, download, FAQ. Prices, the Polar checkout links (one per page language) and the founder limit live in `src/lib/offer.ts`; when the founder discount is used up, set `FOUNDER_OPEN` to false there and the page shows the full price everywhere (visitors in the Americas see dollars, everyone else euros incl. VAT).

**After buying.** Each page language has its own Polar checkout link, whose success URL is that language's thanks page: `https://getmitori.com/thanks/?checkout_id={CHECKOUT_ID}`, or `/de/thanks/` and `/pt-br/thanks/` with the same query (the return URL is `https://getmitori.com/#pricing`). The thanks page tells buyers where their key is and how to activate it.

**Download.** The home and thanks pages share an explicit Windows, Apple Silicon macOS and x86_64 Linux chooser. Publishing a release in [dev-mitori/mitori-releases](https://github.com/dev-mitori/mitori-releases) advances each available target independently:

- Windows retains https://updates.getmitori.com/stable/latest.json and its existing EXE/MSIX parsing and fallback download. An additive MSIX URL takes precedence when present.
- macOS reads https://updates.getmitori.com/stable/macos-aarch64/latest.json; Linux reads https://updates.getmitori.com/stable/linux-x86_64/latest.json. These use Tauri metadata plus an initial-install download object with URL, package (dmg/appimage), SHA-256, status (preview/supported) and optional minimumSystem text. The website links that initial package, never the Mac updater archive.
- Each request updates independently. Missing/invalid macOS or Linux metadata leaves that target unavailable; it never becomes a Windows download. Preview labels describe validation separately from the stable channel.
- Platform requirements, installation/security approval, writable AppImage location and FUSE prerequisites are localised. Feed-supplied minimumSystem text overrides the provisional requirement, so a raised minimum is advertised accurately; keep this technical text language-neutral.

The hero and demo trial buttons lead to this chooser rather than assuming Windows. Without JavaScript the prerendered Windows link still forwards to the existing current-download redirect.

**Checks.** Run `npm test` for the public release-data boundary, `npx playwright install chromium` once and `npm run test:ui` for the actual website UI, then `npm run build` to type-check, bundle and prerender all six pages. Browser tests intercept only the external update feeds and use fresh browser contexts; they do not download installers or contact production analytics.

**Magic UI.** Components are copied into `src/components/magicui/` from the Magic UI registry, as the shadcn CLI would; their keyframes are at the end of `src/index.css`. To add one: `npx shadcn@latest add "https://magicui.design/r/<name>.json"`, or copy its source from the registry.

**Themes.** Light (the logo's cream, ink and red) and dark (ink with violet), following the system unless the visitor picks one in the header's switch. The colours are CSS variables in `src/index.css`, light by default and dark under `.dark` on `<html>`; a script in each HTML page applies the choice before first paint. The choice is kept in `localStorage` (`theme`), a preference the visitor sets themselves, so it needs no consent banner. The app drawings stay dark in both.

**Screens.** The how-it-works pictures are drawn in `src/components/Mocks.tsx` until real screenshots replace them.

## Analytics

PostHog web analytics (EU, the same project as the app), only on getmitori.com, so local previews send nothing (in `npm run dev` events are logged to the console instead). It runs cookieless (no cookies or storage, so no consent banner), which needs *cookieless server hash mode* on in the project's settings. Pageviews come by themselves. Events carry `app: website`, the app's `app: desktop`, and `language` (the page's: `en`, `de`, `pt-BR`).

| Event | When | Properties |
|---|---|---|
| `buy_clicked` | a Buy button (to the Polar checkout) | `placement` (hero, pricing), `currency`, `price` |
| `purchase_completed` | the thank-you page opens with a Polar `checkout_id` | `checkout_id` |
| `download_clicked` | an actual package download link | `platform` (windows, macos, linux), `version`, `package` (exe, msix, dmg, appimage), `placement` (download, thanks) |
| `interest_submitted` | the "Also interested?" form is sent | `email` (optional), `wants_call`, `interest_coach_review`, `interest_annotation_pack`, `interest_coach_licence`, `interest_mac` |
| `interest_coach_review`, `interest_annotation_pack`, `interest_coach_licence`, `interest_mac` | with `interest_submitted`, one per ticked box | `email` |
| `faq_opened` | a FAQ answer is opened | `question` (in English, whatever the page language) |
| `theme_changed` | the theme switch | `theme` (system, light, dark) |
| `language_changed` | the language switcher or the language hint | `from`, `to` (en, de, pt-BR), `placement` (switcher, hint) |

Interest emails live in PostHog: filter `interest_submitted` events and export their `email`. If an ad blocker keeps PostHog from loading, the thank-you message asks the visitor to email instead. Sales themselves are in Polar.

## The app on the page

- `public/screens/*.webp`, `public/screens/de/*.webp`, `public/screens/pt-br/*.webp`: screenshots of
  the real app in each language, taken from the browser demo at 1280×800 (2×) by the app repo's
  `scripts/demo-screenshots.mjs`.
- `public/demo/`: the real app running in the browser, a build of the app repo's frontend
  (`npm run build:demo` there, which swaps its Tauri adapters for in-browser ones: SQLite in
  WebAssembly with a seeded Library, nothing persisted or uploaded). Each app release opens a
  pull request here (branch `demo/app-<tag>`, from the app repo's `website-demo.yml`) that
  replaces `public/demo/` and `public/screens/`: check the screenshots and merge it.
  `src/components/AppDemo.tsx` embeds the demo and answers its notices (import, buy…) with a
  trial or Buy button.
- The match in the demo and screenshots is "2021 BJJ NAGA Tournament, Best Match" by Josh's
  Active Adventures (https://youtu.be/851V3cmB7i0), CC BY: `VideoCredit` in `AppDemo.tsx`
  credits it under the demo and in the footer. Keep it wherever the footage appears.
- New events: `demo_opened`, `demo_screen`, `demo_notice` (`notice`: import, buy, relink, folder, licence).
