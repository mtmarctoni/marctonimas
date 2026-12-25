// @ts-check

import path from "node:path";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://marctonimas.com",
  integrations: [sitemap()],
  security: {
    // Tells browsers which files a page may load. Astro adds the hash of each script it builds.
    // The rules that browsers only accept as a header are in public/_headers.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https://www.icfo.eu",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      // The home page uses style attributes, and hashes don't cover those.
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
    },
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve("./src"),
      },
    },
  },
});
