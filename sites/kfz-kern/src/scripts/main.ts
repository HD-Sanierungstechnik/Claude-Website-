import { status, jetztBerlin } from "./oeffnung";

const reduziert = matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1 · Live-Status und "heute" in der Zeitentabelle
function aktualisiereStatus() {
  const s = status();
  document.querySelectorAll<HTMLElement>("[data-status]").forEach((el) => {
    el.dataset.offen = s.offen === null ? "unklar" : s.offen ? "ja" : "nein";
    const t = el.querySelector("[data-status-text]");
    if (t) t.textContent = s.text;
  });
  const { tag } = jetztBerlin();
  document.querySelectorAll("tr[data-tag]").forEach((tr) => tr.classList.toggle("heute", Number((tr as HTMLElement).dataset.tag) === tag));
}
aktualisiereStatus();
setInterval(aktualisiereStatus, 60_000);

// 2 · Einblendungen beim Scrollen
const io = new IntersectionObserver(
  (eintraege) => eintraege.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
  { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
);
document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

// 3 · Dezente Tiefe: Ebenen im Hero und die Prüfscheibe bewegen sich mit dem Scrollen
if (!reduziert && matchMedia("(min-width: 960px)").matches) {
  const ebenen = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
  const scheibe = document.querySelector<SVGElement>("[data-dreh]");
  let laeuft = false;
  const rahmen = () => {
    const y = scrollY;
    if (y < innerHeight * 1.5) ebenen.forEach((el) => { el.style.transform = `translate3d(0, ${y * Number(el.dataset.parallax)}px, 0)`; });
    if (scheibe) {
      const r = scheibe.getBoundingClientRect();
      const p = (innerHeight - r.top) / (innerHeight + r.height);
      if (p > -0.2 && p < 1.2) scheibe.style.transform = `rotate(${(p - 0.5) * -60}deg)`;
    }
    laeuft = false;
  };
  addEventListener("scroll", () => { if (!laeuft) { laeuft = true; requestAnimationFrame(rahmen); } }, { passive: true });
  rahmen();
}

// 4 · "Genau das anfragen" kreuzt das passende Kästchen im Auftragszettel an
document.querySelectorAll<HTMLAnchorElement>("[data-anliegen]").forEach((a) =>
  a.addEventListener("click", () => {
    const box = document.querySelector<HTMLInputElement>(`[data-anliegen-box="${a.dataset.anliegen}"]`);
    if (box) box.checked = true;
    setTimeout(() => document.querySelector<HTMLInputElement>('#anfrage input[name="fahrzeug"]')?.focus({ preventScroll: true }), 600);
  }),
);

// 5 · Auftragszettel: Datum, Zeitstempel, freundliche Prüfung vor dem Absenden
const form = document.querySelector<HTMLFormElement>("#anfrage form");
if (form) {
  const datum = form.querySelector("[data-auftragsdatum]");
  if (datum) datum.textContent = new Date().toLocaleDateString("de-DE");
  const ts = form.querySelector<HTMLInputElement>("[data-ts]");
  if (ts) ts.value = String(Math.floor(Date.now() / 1000));
  const fehler = form.querySelector<HTMLElement>("[data-fehler]")!;
  if (new URLSearchParams(location.search).has("fehler")) {
    fehler.textContent = "Das Abschicken hat leider nicht geklappt. Bitte rufen Sie kurz an oder versuchen Sie es noch einmal.";
    fehler.hidden = false;
  }
  form.addEventListener("submit", (ev) => {
    const vorschau = document.documentElement.dataset.vorschau !== undefined;
    const leer = [...form.querySelectorAll<HTMLInputElement>("[required]")].filter((f) => (f.type === "checkbox" ? !f.checked : !f.value.trim()));
    form.querySelectorAll("[aria-invalid]").forEach((f) => f.removeAttribute("aria-invalid"));
    if (leer.length) {
      ev.preventDefault();
      leer.forEach((f) => f.setAttribute("aria-invalid", "true"));
      const namen = leer.map((f) => (f.name === "datenschutz" ? "die Einwilligung" : f.name === "telefon" ? "Ihre Telefonnummer" : "Ihren Namen"));
      fehler.textContent = `Bitte noch ${namen.join(" und ")} angeben.`;
      fehler.hidden = false;
      leer[0].focus();
    } else if (vorschau) {
      // Klickbare Vorschau ohne PHP: nichts wird verschickt, das sagen wir offen.
      ev.preventDefault();
      fehler.textContent = "Vorschau: Hier wird nichts verschickt. Auf der fertigen Seite geht die Anfrage per E-Mail an die Werkstatt.";
      fehler.hidden = false;
    }
  });
}

// 6 · Mobile Leiste erscheint, sobald der Anruf-Button im Hero aus dem Bild ist
const leiste = document.querySelector("[data-mbar]");
const ruf = document.querySelector("#anrufen");
const anfrage = document.querySelector("#anfrage");
if (leiste && ruf) {
  let rufWeg = false, anfrageDa = false;
  const setze = () => leiste.classList.toggle("ist-sichtbar", rufWeg && !anfrageDa);
  new IntersectionObserver(([e]) => { rufWeg = !e.isIntersecting && e.boundingClientRect.top < 0; setze(); }).observe(ruf);
  if (anfrage) new IntersectionObserver(([e]) => { anfrageDa = e.isIntersecting; setze(); }, { threshold: 0.15 }).observe(anfrage);
}
