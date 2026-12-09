import { status, jetztBerlin } from "./oeffnung";

const reduziert = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ohneHover = matchMedia("(hover: none)").matches;
const $$ = <T extends Element = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)] as T[];
const klemm = (v: number) => Math.min(1, Math.max(0, v));

// 1 · Öffnungsstatus (Zeitzone Berlin) und "heute" in der Tabelle
function aktualisiereStatus() {
  const s = status();
  const offen = s.offen === null ? "unklar" : s.offen ? "ja" : "nein";
  $$("[data-status-punkt]").forEach((el) => (el.dataset.offen = offen));
  $$("[data-status-text]").forEach((el) => (el.textContent = s.text));
  const { tag } = jetztBerlin();
  $$("tr[data-tag]").forEach((tr) => tr.classList.toggle("heute", Number(tr.dataset.tag) === tag));
}
aktualisiereStatus();
setInterval(aktualisiereStatus, 60_000);

// 2 · Headlines steigen aus der Maske, Blöcke blenden ein
const sichtbar = new IntersectionObserver(
  (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("ist-da"); sichtbar.unobserve(e.target); } }),
  { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
);
$$("[data-zeilen], [data-auf]").forEach((el) => sichtbar.observe(el));

// 3 · Scroll-Fortschritt als CSS-Variable --p (Hero-Szene, Bildmasken, Parallax)
const szenen = $$("[data-szene]");
const sichtElemente = $$("[data-sicht]");
const zeilen = $$("[data-zeile]");
const nav = document.querySelector<HTMLElement>("[data-nav]");
const leiste = document.querySelector<HTMLElement>("[data-leiste]");
const anfrage = document.querySelector<HTMLElement>("#anfrage");
let geplant = false;

function rahmen() {
  geplant = false;
  const vh = innerHeight;
  if (!reduziert) {
    for (const s of szenen) {
      const r = s.getBoundingClientRect();
      if (r.bottom < -50 || r.top > vh) continue;
      s.style.setProperty("--p", klemm(-r.top / (r.height - vh)).toFixed(4));
    }
    for (const el of sichtElemente) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) continue;
      el.style.setProperty("--p", klemm((vh - r.top) / (vh + r.height)).toFixed(4));
    }
  }
  const heroEnde = szenen[0] ? szenen[0].getBoundingClientRect().bottom : 0;
  // Navigation: über dem Hero durchsichtig, danach fest; Farbe je nach Abschnitt darunter
  if (nav && !nav.hasAttribute("data-immer-fest")) {
    const hr = szenen[0]?.getBoundingClientRect();
    // Ab der weißen Blende am Hero-Ende (p > 0.8) braucht die Navigation schon ihren festen, hellen Grund
    const inBlende = hr ? -hr.top / (hr.height - vh) > 0.86 && hr.bottom > 0 : false;
    nav.classList.toggle("ist-fest", heroEnde < 80 || inBlende);
    const unter = document.elementsFromPoint(innerWidth / 2, 70).find((e) => e.closest("section, footer") && !e.closest("[data-nav]"));
    nav.classList.toggle("auf-dunkel", !inBlende && !!unter?.closest(".dunkel"));
  }
  // Mobile Leiste: nach dem Hero sichtbar, nicht über dem Formular
  if (leiste) {
    const ar = anfrage?.getBoundingClientRect();
    const amFormular = ar ? ar.top < vh * 0.8 && ar.bottom > 0 : false;
    leiste.classList.toggle("ist-sichtbar", heroEnde < vh * 0.3 && !amFormular);
  }
  // Leistungen auf Touch-Geräten: die Zeile in der Bildschirmmitte zeigt ihr Bild
  if (ohneHover) {
    let beste: HTMLElement | null = null;
    let abstand = Infinity;
    for (const z of zeilen) {
      const r = z.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - vh / 2);
      if (d < abstand && d < vh * 0.25) { abstand = d; beste = z; }
    }
    for (const z of zeilen) {
      const an = z === beste;
      if (z.classList.contains("ist-aktiv") !== an) { z.classList.toggle("ist-aktiv", an); spieleVideo(z, an); }
    }
  }
}
const planen = () => { if (!geplant) { geplant = true; requestAnimationFrame(rahmen); } };
addEventListener("scroll", planen, { passive: true });
addEventListener("resize", planen);

// 4 · Videos: erst laden, wenn sie gebraucht werden; nur abspielen, wenn sichtbar
function ladeVideo(v: HTMLVideoElement) {
  if (v.dataset.src && !v.getAttribute("src")) { v.src = v.dataset.src; v.load(); }
}
function spieleVideo(z: Element, an: boolean) {
  const v = z.querySelector<HTMLVideoElement>("video");
  if (!v) return;
  if (an) { ladeVideo(v); if (!reduziert) v.play().catch(() => {}); } else v.pause();
}
const videoBeobachter = new IntersectionObserver((es) => es.forEach((e) => {
  const v = e.target as HTMLVideoElement;
  if (e.isIntersecting) { ladeVideo(v); if (!reduziert && !v.closest("[data-zeile]")) v.play().catch(() => {}); }
  else v.pause();
}), { rootMargin: "200px 0px" });
$$<HTMLVideoElement>("video").forEach((v) => videoBeobachter.observe(v));
if (reduziert) $$<HTMLVideoElement>("[data-video]").forEach((v) => { v.autoplay = false; v.pause(); });
for (const z of zeilen) {
  z.addEventListener("mouseenter", () => spieleVideo(z, true));
  z.addEventListener("mouseleave", () => spieleVideo(z, false));
}
rahmen();

// 5 · "Genau das anfragen" wählt das passende Anliegen im Formular
$$<HTMLAnchorElement>("[data-anliegen]").forEach((a) =>
  a.addEventListener("click", () => {
    const box = document.querySelector<HTMLInputElement>(`[data-anliegen-box="${a.dataset.anliegen}"]`);
    if (box) box.checked = true;
  }),
);

// 6 · Formular: Zeitstempel (Spamschutz), freundliche Prüfung, Vorschau-Hinweis
const form = document.querySelector<HTMLFormElement>("#anfrage form");
if (form) {
  const ts = form.querySelector<HTMLInputElement>("[data-ts]");
  if (ts) ts.value = String(Math.floor(Date.now() / 1000));
  const fehler = form.querySelector<HTMLElement>("[data-fehler]")!;
  if (new URLSearchParams(location.search).has("fehler")) {
    fehler.textContent = "Das Abschicken hat leider nicht geklappt. Bitte rufen Sie kurz an oder versuchen Sie es noch einmal.";
    fehler.hidden = false;
  }
  form.addEventListener("submit", (ev) => {
    const vorschau = document.documentElement.dataset.vorschau !== undefined;
    const leer = $$<HTMLInputElement>("#anfrage [required]").filter((f) => (f.type === "checkbox" ? !f.checked : !f.value.trim()));
    form.querySelectorAll("[aria-invalid]").forEach((f) => f.setAttribute("aria-invalid", "false"));
    if (leer.length) {
      ev.preventDefault();
      leer.forEach((f) => f.setAttribute("aria-invalid", "true"));
      const namen = leer.map((f) => (f.name === "datenschutz" ? "die Einwilligung" : f.name === "telefon" ? "Ihre Telefonnummer" : "Ihren Namen"));
      fehler.textContent = `Bitte noch ${namen.join(" und ")} angeben.`;
      fehler.hidden = false;
      leer[0].focus();
    } else if (vorschau) {
      ev.preventDefault();
      fehler.textContent = "Vorschau: Hier wird nichts verschickt. Auf der fertigen Seite geht die Anfrage per E-Mail an die Werkstatt.";
      fehler.hidden = false;
    }
  });
}
