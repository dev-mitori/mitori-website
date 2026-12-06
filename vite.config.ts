import path from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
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
