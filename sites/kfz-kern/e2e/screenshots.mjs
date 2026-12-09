// Screenshots + Grundprüfungen. Aufruf: node e2e/screenshots.mjs [url] [breiten, z. B. 390,1440]
// Erwartet einen laufenden Server (z. B. `python3 -m http.server 4321 -d dist`).
// Macht pro Breite Bildschirmfotos in Scroll-Schritten (Szenen sind scroll-gesteuert).
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");

const url = process.argv[2] ?? "http://localhost:4321/";
const breiten = (process.argv[3] ?? "390,768,1440").split(",").map(Number);
const out = new URL("./screenshots/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
let fehler = 0;
for (const w of breiten) {
  const h = w < 800 ? 844 : 900;
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 800 });
  const logs = [];
  page.on("console", (m) => m.type() === "error" && logs.push(m.text()));
  page.on("pageerror", (e) => logs.push(String(e)));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const hoehe = await page.evaluate(() => document.documentElement.scrollHeight);
  let n = 0;
  for (let y = 0; y < hoehe; y += Math.round(h * 0.85)) {
    await page.evaluate((y) => scrollTo(0, y), y);
    await page.waitForTimeout(1300);
    await page.screenshot({ path: `${out}${w}-${String(n++).padStart(2, "0")}.png` });
  }
  const ueberlauf = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (ueberlauf > 0) { console.log(`✗ ${w}px: horizontaler Überlauf ${ueberlauf}px`); fehler++; }
  if (logs.length) { console.log(`✗ ${w}px: Konsolenfehler`, logs); fehler++; }
  console.log(`${w}px: ${n} Bilder, Seitenhöhe ${hoehe}px`);
  await page.close();
}
await browser.close();
console.log(fehler ? `${fehler} Problem(e)` : "✓ keine Überläufe, keine Konsolenfehler");
process.exit(fehler ? 1 : 0);
