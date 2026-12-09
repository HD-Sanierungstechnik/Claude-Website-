// @ts-check
import { defineConfig } from "astro/config";

// Statische Seite: `npm run build` erzeugt `dist/`, das auf jedem Hosting läuft.
export default defineConfig({
  site: "https://www.kfz-kern.de", // Platzhalter, echte Domain beim Go-live eintragen
  build: { format: "file", inlineStylesheets: "auto" },
  trailingSlash: "never",
});
