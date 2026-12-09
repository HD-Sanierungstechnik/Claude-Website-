// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Statische Seite: `npm run build` erzeugt `dist/`, das auf jedem Hosting läuft.
// Jede Seite liegt in einem eigenen Ordner (/leistungen/index.html), Adressen enden mit "/".
export default defineConfig({
  site: "https://www.kfz-kern.de", // Platzhalter, echte Domain beim Go-live eintragen
  build: { format: "directory", inlineStylesheets: "auto" },
  trailingSlash: "ignore",
  integrations: [sitemap({ filter: (s) => !/\/(danke|404)\/?$/.test(s) })],
});
