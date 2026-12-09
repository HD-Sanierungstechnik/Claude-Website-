import { status, jetztBerlin } from "./oeffnung";

const reduziert = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ohneHover = matchMedia("(hover: none)").matches;
const sparen = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)] as T[];
const klemm = (v: number) => Math.min(1, Math.max(0, v));

// 1 · Öffnungsstatus (Zeitzone Berlin) und "heute" in der Tabelle
function aktualisiereStatus() {
  const s = status();
  const offen = s.offen === null ? "unklar" : s.offen ? "ja" : "nein";
  $$("[data-status-punkt]").forEach((el) => (el.dataset.offen = offen));
  $$("[data-status-text]").forEach((el) => (el.textContent = s.text));
  const { tag } = jetztBerlin();
  $$("tr[data-tag]").forEach((tr) => tr.classList.toggle("heute", Number(tr.dataset.tag) === tag));
  $$("[data-wochentag]").forEach((el) => el.classList.toggle("heute", Number(el.dataset.wochentag) === tag));
}
aktualisiereStatus();
setInterval(aktualisiereStatus, 60_000);

// 2 · Headlines steigen aus der Maske, Blöcke blenden ein
const sichtbar = new IntersectionObserver(
  (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("ist-da"); sichtbar.unobserve(e.target); } }),
  { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
);
$$("[data-zeilen], [data-auf]").forEach((el) => sichtbar.observe(el));

// 3 · Videos: Stimmungsvideos laden erst in der Nähe, spielen nur sichtbar und nie bei "Bewegung reduzieren"
function ladeVideo(v: HTMLVideoElement) {
  if (sparen) return;
  const offen = $$<HTMLSourceElement>("source[data-src]", v);
  if (!offen.length) return;
  offen.forEach((s) => { s.src = s.dataset.src!; s.removeAttribute("data-src"); });
  v.load();
}
function spiele(v: HTMLVideoElement | null, an: boolean) {
  if (!v) return;
  if (an && !reduziert && !sparen) { ladeVideo(v); v.play().catch(() => {}); } else v.pause();
}
const stimmungen = $$<HTMLVideoElement>("video[data-stimmung]");
if (sparen || reduziert) stimmungen.forEach((v) => { v.autoplay = false; v.pause(); });
if (sparen) stimmungen.forEach((v) => { $$<HTMLSourceElement>("source[src]", v).forEach((s) => s.removeAttribute("src")); v.load(); });
const videoBeobachter = new IntersectionObserver((es) => es.forEach((e) => {
  const v = e.target as HTMLVideoElement;
  if (e.isIntersecting) { ladeVideo(v); if (!v.closest("[data-nur-aktiv]")) spiele(v, true); }
  else v.pause();
}), { rootMargin: "300px 0px" });
stimmungen.forEach((v) => videoBeobachter.observe(v));
// Zeilen und Filmkarten: Video läuft nur beim Überfahren (Touch: wenn mittig im Bild)
const aktivierbar = $$("[data-nur-aktiv]");
for (const z of aktivierbar) {
  z.addEventListener("mouseenter", () => spiele(z.querySelector("video"), true));
  z.addEventListener("mouseleave", () => spiele(z.querySelector("video"), false));
  z.addEventListener("focusin", () => spiele(z.querySelector("video"), true));
  z.addEventListener("focusout", () => spiele(z.querySelector("video"), false));
}

// 4 · Scroll-Fortschritt als CSS-Variable --p, Navigation, mobile Leiste, Touch-Aktivierung
const szenen = $$("[data-szene]");
const sichtElemente = $$("[data-sicht]");
const hero = document.querySelector<HTMLElement>("[data-hero]");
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
      s.style.setProperty("--p", klemm(-r.top / Math.max(1, r.height - vh)).toFixed(4));
    }
    for (const el of sichtElemente) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) continue;
      el.style.setProperty("--p", klemm((vh - r.top) / (vh + r.height)).toFixed(4));
    }
  }
  const hr = hero?.getBoundingClientRect();
  const heroEnde = hr ? hr.bottom : 0;
  if (nav && !nav.classList.contains("menue-offen")) {
    // Am Ende der Hero-Szene (weiße Blende) braucht die Navigation schon ihren festen, hellen Grund
    const inBlende = hr && hero!.hasAttribute("data-szene") ? -hr.top / (hr.height - vh) > 0.86 && hr.bottom > 0 : false;
    if (!nav.hasAttribute("data-immer-fest")) nav.classList.toggle("ist-fest", heroEnde < 80 || inBlende);
    const unter = document.elementsFromPoint(innerWidth / 2, 70).find((e) => e.closest("section, footer, [data-dunkel-flaeche]") && !e.closest("[data-nav]"));
    nav.classList.toggle("auf-dunkel", !inBlende && !!unter?.closest(".dunkel"));
  }
  if (leiste) {
    const ar = anfrage?.getBoundingClientRect();
    const amFormular = ar ? ar.top < vh * 0.9 && ar.bottom > 0 : false;
    const weitGenug = hero ? heroEnde < vh * 0.3 : scrollY > vh * 0.5;
    leiste.classList.toggle("ist-sichtbar", weitGenug && !amFormular);
  }
  if (ohneHover && aktivierbar.length) {
    let beste: HTMLElement | null = null;
    let abstand = Infinity;
    for (const z of aktivierbar) {
      const r = z.getBoundingClientRect();
      if (r.right < 0 || r.left > innerWidth) continue;
      const d = Math.abs(r.top + r.height / 2 - vh / 2) + Math.abs(r.left + r.width / 2 - innerWidth / 2) * 0.5;
      if (d < abstand && Math.abs(r.top + r.height / 2 - vh / 2) < vh * 0.3) { abstand = d; beste = z; }
    }
    for (const z of aktivierbar) {
      const an = z === beste;
      if (z.classList.contains("ist-aktiv") !== an) { z.classList.toggle("ist-aktiv", an); spiele(z.querySelector("video"), an); }
    }
  }
}
const planen = () => { if (!geplant) { geplant = true; requestAnimationFrame(rahmen); } };
addEventListener("scroll", planen, { passive: true });
addEventListener("resize", planen);
document.querySelectorAll("[data-streifen]").forEach((s) => s.addEventListener("scroll", planen, { passive: true }));
rahmen();

// 5 · Film-Player: ein Dialog für alle Filme, startet erst nach Klick, mit Steuerung und Untertiteln
type Film = { titel: string; poster: string; gross: string[]; klein: string[]; untertitel: string | null; ton: boolean };
const player = document.querySelector<HTMLDialogElement>("[data-player]");
let ausloeser: HTMLElement | null = null;
function oeffneFilm(f: Film, von: HTMLElement) {
  if (!player) return;
  ausloeser = von;
  const buehne = player.querySelector<HTMLElement>("[data-player-buehne]")!;
  player.querySelector("[data-player-titel]")!.textContent = f.titel;
  const v = document.createElement("video");
  v.controls = true; v.playsInline = true; v.preload = "auto"; v.poster = f.poster;
  if (!f.ton) { v.muted = true; v.loop = true; }
  const quellen = innerWidth > 1100 ? f.gross : f.klein;
  quellen.forEach((src) => { const s = document.createElement("source"); s.src = src; s.type = src.endsWith(".webm") ? "video/webm" : "video/mp4"; v.append(s); });
  if (f.untertitel) { const t = document.createElement("track"); t.kind = "subtitles"; t.srclang = "de"; t.label = "Deutsch"; t.src = f.untertitel; t.default = true; v.append(t); }
  v.setAttribute("aria-label", f.titel);
  buehne.replaceChildren(v);
  player.showModal();
  document.documentElement.style.overflow = "hidden";
  v.play().catch(() => {});
}
function schliesseFilm() {
  if (!player?.open) return;
  player.querySelector("video")?.pause();
  player.close();
}
player?.addEventListener("close", () => {
  player.querySelector("[data-player-buehne]")!.replaceChildren();
  document.documentElement.style.overflow = "";
  ausloeser?.focus();
});
player?.querySelector("[data-player-zu]")?.addEventListener("click", schliesseFilm);
player?.addEventListener("click", (e) => { if (e.target === player) schliesseFilm(); });
$$("[data-film]").forEach((k) => k.addEventListener("click", (e) => { e.preventDefault(); oeffneFilm(JSON.parse(k.dataset.film!), k); }));

// 6 · Mobiles Menü
const menue = document.querySelector<HTMLElement>("[data-menue]");
const menueKnopf = document.querySelector<HTMLButtonElement>("[data-menue-knopf]");
function menueSetzen(auf: boolean) {
  if (!menue || !menueKnopf || !nav) return;
  menue.hidden = !auf;
  menueKnopf.setAttribute("aria-expanded", String(auf));
  menueKnopf.querySelector(".nav__menue-text")!.textContent = auf ? "Schließen" : "Menü";
  nav.classList.toggle("menue-offen", auf);
  document.documentElement.style.overflow = auf ? "hidden" : "";
  if (auf) menue.querySelector<HTMLElement>("a")?.focus(); else { menueKnopf.focus(); planen(); }
}
menueKnopf?.addEventListener("click", () => menueSetzen(menue!.hidden));
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menue && !menue.hidden) menueSetzen(false);
  // Fokus bleibt im offenen Menü
  if (e.key === "Tab" && menue && !menue.hidden) {
    const ziele = [menueKnopf!, ...$$<HTMLElement>("a", menue)];
    const i = ziele.indexOf(document.activeElement as HTMLElement);
    const n = e.shiftKey ? (i <= 0 ? ziele.length - 1 : i - 1) : (i === ziele.length - 1 ? 0 : i + 1);
    e.preventDefault(); ziele[n].focus();
  }
});
matchMedia("(min-width: 960px)").addEventListener("change", (m) => { if (m.matches && menue && !menue.hidden) menueSetzen(false); });

// 7 · Leistungen: Kapitel-Index zeigt, wo man gerade ist
const indexLinks = $$<HTMLAnchorElement>("[data-index] a");
if (indexLinks.length) {
  const kb = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    indexLinks.forEach((a) => a.toggleAttribute("aria-current", a.hash === `#${e.target.id}`));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("[data-kapitel]").forEach((k) => kb.observe(k));
}

// 8 · Filmstreifen: Pfeile blättern um eine Karte
$$("[data-streifen-wrap]").forEach((w) => {
  const s = w.querySelector<HTMLElement>("[data-streifen]")!;
  const schritt = () => (s.querySelector<HTMLElement>("li")?.offsetWidth ?? 300) + 16;
  w.querySelector("[data-zurueck]")?.addEventListener("click", () => s.scrollBy({ left: -schritt(), behavior: reduziert ? "auto" : "smooth" }));
  w.querySelector("[data-vor]")?.addEventListener("click", () => s.scrollBy({ left: schritt(), behavior: reduziert ? "auto" : "smooth" }));
});

// 9 · Formular: Anliegen aus der Adresse vorauswählen, Zeitstempel (Spamschutz), freundliche Prüfung
const form = document.querySelector<HTMLFormElement>("#anfrage form");
if (form) {
  const params = new URLSearchParams(location.search);
  const vorwahl = params.get("anliegen");
  if (vorwahl) {
    const box = form.querySelector<HTMLInputElement>(`[data-anliegen-box="${CSS.escape(vorwahl)}"]`);
    if (box) box.checked = true;
  }
  const ts = form.querySelector<HTMLInputElement>("[data-ts]");
  if (ts) ts.value = String(Math.floor(Date.now() / 1000));
  const fehler = form.querySelector<HTMLElement>("[data-fehler]")!;
  if (params.has("fehler")) {
    fehler.textContent = "Das Abschicken hat leider nicht geklappt. Bitte rufen Sie kurz an oder versuchen Sie es noch einmal.";
    fehler.hidden = false;
  }
  form.addEventListener("submit", (ev) => {
    const vorschau = document.documentElement.dataset.vorschau !== undefined;
    const leer = $$<HTMLInputElement>("[required]", form).filter((f) => (f.type === "checkbox" ? !f.checked : !f.value.trim()));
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
