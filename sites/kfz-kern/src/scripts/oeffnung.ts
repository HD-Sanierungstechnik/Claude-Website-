import { OEFFNUNGSZEITEN } from "../data/werkstatt";

/** Aktuelle Zeit in Europe/Berlin als Wochentag (0 = Montag) und Minuten seit Mitternacht. */
export function jetztBerlin(d = new Date()) {
  const teile = new Intl.DateTimeFormat("de-DE", {
    timeZone: "Europe/Berlin", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(d);
  const get = (t: string) => teile.find((p) => p.type === t)?.value ?? "";
  const tage = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
  const tag = tage.indexOf(get("weekday").replace(".", ""));
  return { tag, minuten: Number(get("hour")) * 60 + Number(get("minute")) };
}

const min = (hhmm: string) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
const uhr = (hhmm: string) => hhmm.replace(/^0/, "").replace(":00", "");

export function status(d = new Date()): { offen: boolean | null; text: string } {
  const { tag, minuten } = jetztBerlin(d);
  const heute = OEFFNUNGSZEITEN[tag];
  if (heute && heute.zeiten === null) return { offen: null, text: `${heute.name} · Zeiten bitte telefonisch erfragen` };
  if (heute?.zeiten) {
    for (const [von, bis] of heute.zeiten) {
      if (minuten >= min(von) && minuten < min(bis)) return { offen: true, text: `Jetzt geöffnet · bis ${uhr(bis)} Uhr` };
    }
    const spaeter = heute.zeiten.find(([von]) => minuten < min(von));
    if (spaeter) return { offen: false, text: `Geschlossen · öffnet ${uhr(spaeter[0])} Uhr` };
  }
  // nächster Tag mit bekannten Zeiten
  for (let i = 1; i <= 7; i++) {
    const t = OEFFNUNGSZEITEN[(tag + i) % 7];
    if (t.zeiten === null) return { offen: false, text: `Geschlossen · ${t.name}: bitte anrufen` };
    if (t.zeiten.length) {
      const wann = i === 1 ? "morgen" : t.name;
      return { offen: false, text: `Geschlossen · öffnet ${wann} ${uhr(t.zeiten[0][0])} Uhr` };
    }
  }
  return { offen: null, text: "Mo–Fr 8–18 Uhr" };
}
