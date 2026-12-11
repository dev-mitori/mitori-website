// After `vite build` (the browser bundle, with index.html and thanks/index.html) and
// `vite build --ssr src/prerender.tsx`, write every page in every language into dist/:
// /, /de/, /pt-br/ and their thanks/ pages. Each gets its own <html lang>, head tags
// (from the dictionaries) and the page's prerendered markup in #root.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const server = path.join(root, "node_modules/.prerender");
const { render, LANGS, PAGES, pagePath } = await import(pathToFileURL(path.join(server, "prerender.js")).href);

const templates = {
  home: readFileSync(path.join(dist, "index.html"), "utf8"),
  thanks: readFileSync(path.join(dist, "thanks/index.html"), "utf8"),
};

function between(html, name, content) {
  const pattern = new RegExp(`<!--${name}-->[\\s\\S]*?<!--/${name}-->`);
  if (!pattern.test(html)) throw new Error(`The page template has no <!--${name}--> … <!--/${name}--> markers.`);
  return html.replace(pattern, () => content);
}

for (const page of PAGES) {
  for (const lang of LANGS) {
    const { htmlLang, head, html } = render(lang, page);
    let out = templates[page].replace(/<html lang="[^"]*"/, `<html lang="${htmlLang}"`);
    out = between(out, "head", head);
    // Marked so the temporary password screen can hide it before first paint (see PasswordGate).
    out = between(out, "app", `<div data-prerendered style="display:contents">${html}</div>`);
    const file = path.join(dist, pagePath(lang, page), "index.html");
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, out);
    console.log(`prerendered ${pagePath(lang, page)}`);
  }
}

rmSync(server, { recursive: true, force: true });
