// Screenshots aller Breakpoints + Grundprüfungen. Aufruf: node e2e/screenshots.mjs [url]
// Erwartet einen laufenden Server (z. B. `npx astro preview` oder `python3 -m http.server -d dist`).
import { createRequire } from "node:module";
// Playwright aus dem Projekt oder global (NODE_PATH) laden
const { chromium } = createRequire(import.meta.url)("playwright");
import { mkdirSync } from "node:fs";

const url = process.argv[2] ?? "http://localhost:4321/";
const out = new URL("./screenshots/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });
const breiten = [375, 390, 430, 768, 1024, 1440];
const browser = await chromium.launch();
let fehler = 0;
for (const w of breiten) {
  const page = await browser.newPage({ viewport: { width: w, height: w < 800 ? 812 : 900 }, deviceScaleFactor: 1 });
  const logs = [];
  page.on("console", (m) => m.type() === "error" && logs.push(m.text()));
  page.on("pageerror", (e) => logs.push(String(e)));
  await page.goto(url, { waitUntil: "networkidle" });
  // durchscrollen, damit alle Einblendungen auslösen
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= h; y += 400) { await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(60); }
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(900);
  const ueberlauf = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (ueberlauf > 0) { console.log(`✗ ${w}px: horizontaler Überlauf ${ueberlauf}px`); fehler++; }
  if (logs.length) { console.log(`✗ ${w}px: Konsolenfehler`, logs); fehler++; }
  await page.screenshot({ path: `${out}${w}-voll.png`, fullPage: true });
  await page.screenshot({ path: `${out}${w}-erster-blick.png` });
  await page.close();
}
await browser.close();
console.log(fehler ? `${fehler} Problem(e)` : "✓ keine Überläufe, keine Konsolenfehler");
process.exit(fehler ? 1 : 0);
