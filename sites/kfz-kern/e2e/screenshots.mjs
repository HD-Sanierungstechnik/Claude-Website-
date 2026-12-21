// Screenshots + Grundprüfungen für alle Seiten.
// Aufruf: node e2e/screenshots.mjs [basis-url] [breiten, z. B. 390,1440] [seiten, z. B. /,/kontakt/]
// Erwartet einen laufenden Server (z. B. `python3 -m http.server 4321 -d dist`).
// Prüft je Seite: horizontaler Überlauf, Konsolenfehler, fehlgeschlagene Dateien, tote interne Links.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");

const basis = (process.argv[2] ?? "http://localhost:4321").replace(/\/$/, "");
const breiten = (process.argv[3] ?? "390,768,1440").split(",").map(Number);
const seiten = (process.argv[4] ?? "/,/leistungen/,/hu-au/,/werkstatt/,/kontakt/,/gibt-es-nicht/,/impressum/").split(",");
const out = new URL("./screenshots/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
let fehler = 0;
const geprueft = new Map();
for (const pfad of seiten) {
  const name = pfad === "/" ? "start" : pfad.replace(/\//g, "");
  for (const w of breiten) {
    const h = w < 800 ? 844 : 900;
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 800 });
    const logs = [];
    page.on("console", (m) => m.type() === "error" && !/404/.test(m.text()) && logs.push(m.text()));
    page.on("pageerror", (e) => logs.push(String(e)));
    page.on("response", (r) => { if (r.status() >= 400 && !r.url().endsWith(pfad)) logs.push(`${r.status()} ${r.url()}`); });
    await page.goto(basis + pfad, { waitUntil: "networkidle" });
    await page.waitForTimeout(800);
    const hoehe = await page.evaluate(() => document.documentElement.scrollHeight);
    let n = 0;
    for (let y = 0; y < hoehe; y += Math.round(h * 0.85)) {
      await page.evaluate((y) => scrollTo(0, y), y);
      await page.waitForTimeout(1100);
      await page.screenshot({ path: `${out}${name}-${w}-${String(n++).padStart(2, "0")}.png` });
    }
    const ueberlauf = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (ueberlauf > 0) { console.log(`✗ ${pfad} ${w}px: horizontaler Überlauf ${ueberlauf}px`); fehler++; }
    if (logs.length) { console.log(`✗ ${pfad} ${w}px:`, [...new Set(logs)]); fehler++; }
    // interne Links einmal prüfen
    const links = await page.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => a.href).filter((h) => h.startsWith(location.origin)));
    for (const l of links) {
      const ohne = l.split("#")[0];
      if (geprueft.has(ohne)) continue;
      const r = await page.request.get(ohne).catch(() => null);
      geprueft.set(ohne, r?.status() ?? 0);
      if (!r || r.status() >= 400) { console.log(`✗ toter Link auf ${pfad}: ${ohne} (${r?.status()})`); fehler++; }
    }
    console.log(`${pfad} ${w}px: ${n} Bilder, Höhe ${hoehe}px`);
    await page.close();
  }
}
await browser.close();
console.log(fehler ? `${fehler} Problem(e)` : `✓ keine Überläufe, keine Konsolenfehler, ${geprueft.size} interne Links in Ordnung`);
process.exit(fehler ? 1 : 0);
