import path from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";

/**
 * In `npm run dev`, serve /de/ and /pt-br/ (and their thanks/ pages) from the English
 * templates; the page reads its language from the path. The build writes real pages
 * for them instead (scripts/prerender.mjs).
 */
function languagePaths(): Plugin {
  return {
    name: "mitori-language-paths",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const match = req.url?.match(/^\/(?:de|pt-br)\/(thanks\/)?(?:[?#].*)?$/i);
        if (match) req.url = `/${match[1] ?? ""}index.html`;
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), languagePaths()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, "index.html"),
        // Polar's checkout success URL: https://getmitori.com/thanks/?checkout_id={CHECKOUT_ID}
        thanks: path.resolve(import.meta.dirname, "thanks/index.html"),
      },
    },
  },
});
