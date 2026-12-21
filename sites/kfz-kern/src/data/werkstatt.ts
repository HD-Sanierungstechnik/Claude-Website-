// Alle Fakten der Werkstatt an einer Stelle.
// Quelle: bisherige Seite autofit.com/kern-thomas (Startseite + Impressum), abgerufen am 09.12.2026.
// Was dort fehlte oder widersprüchlich war, steht als `null` bzw. in OFFENE_PUNKTE und wird
// auf der Seite sichtbar als "wird ergänzt" angezeigt, nie erfunden.

export const WERKSTATT = {
  name: "Kfz-Werkstatt Thomas Kern",
  kurz: "Kern",
  inhaber: "Thomas Kern",
  rechtsform: "Einzelunternehmen",
  strasse: "Kleinabenberg C 9",
  plz: "91183",
  ort: "Abenberg",
  ortsteil: "Kleinabenberg",
  telefonAnzeige: "09178 9961448",
  telefonLink: "tel:+4991789961448",
  email: "kfz-werkstatt.kern@hotmail.com",
  ustId: "DE325606748",
  // Für "Route planen": externer Link, keine eingebettete Karte (keine Daten an Dritte beim Laden).
  routeLink:
    "https://www.google.com/maps/dir/?api=1&destination=Kleinabenberg%20C%209%2C%2091183%20Abenberg",
  osmLink: "https://www.openstreetmap.org/search?query=Kleinabenberg%20C%209%2C%2091183%20Abenberg",
} as const;

export type Zeitfenster = [string, string];
export type Tag = {
  name: string;
  kurz: string;
  /** null = Angabe fehlt/unklar (wird als "wird ergänzt" angezeigt), [] = geschlossen */
  zeiten: Zeitfenster[] | null;
  hinweis?: string;
};

const WERKTAG: Zeitfenster[] = [
  ["08:00", "12:00"],
  ["12:45", "18:00"],
];

// Index 0 = Montag
export const OEFFNUNGSZEITEN: Tag[] = [
  { name: "Montag", kurz: "Mo", zeiten: WERKTAG },
  { name: "Dienstag", kurz: "Di", zeiten: WERKTAG },
  { name: "Mittwoch", kurz: "Mi", zeiten: WERKTAG },
  { name: "Donnerstag", kurz: "Do", zeiten: WERKTAG },
  { name: "Freitag", kurz: "Fr", zeiten: WERKTAG, hinweis: "Prüftag HU/AU" },
  // Alte Seite: "00:00 - 00:00 Uhr" = Platzhalter. Mit Thomas Kern klären.
  { name: "Samstag", kurz: "Sa", zeiten: null },
  { name: "Sonntag", kurz: "So", zeiten: [] },
];

export type Anliegen = {
  id: string;
  frage: string; // in der Sprache der Kunden
  antwort: string;
  leistungen: string[];
};

// "Was hat Ihr Auto?" – vom Symptom zur Leistung. Nur Leistungen, die die Werkstatt laut alter Seite anbietet.
export const ANLIEGEN: Anliegen[] = [
  {
    id: "warnleuchte",
    frage: "Eine Warnleuchte ist an",
    antwort:
      "Wir lesen den Fehlerspeicher aus und suchen die Ursache, egal welche Marke und welches Baujahr, und reparieren, was kaputt ist.",
    leistungen: ["Diagnose", "Elektrik und Elektronik", "Reparaturen aller Marken"],
  },
  {
    id: "bremsen",
    frage: "Die Bremse quietscht oder zieht",
    antwort:
      "Bremsen prüfen wir auf dem eigenen Bremsenprüfstand. Ersetzt wird mit Teilen in Erstausrüsterqualität.",
    leistungen: ["Bremsen", "Stoßdämpferprüfung"],
  },
  {
    id: "hu-au",
    frage: "HU und AU sind fällig",
    antwort:
      "Freitags prüft eine amtlich anerkannte Prüforganisation direkt bei uns, für Benziner und Diesel. Termin bitte vorher telefonisch ausmachen.",
    leistungen: ["Hauptuntersuchung", "Abgasuntersuchung"],
  },
  {
    id: "reifen",
    frage: "Reifen wechseln oder einlagern",
    antwort:
      "Sommer-, Winter- oder Allwetterreifen: Wir wechseln, reparieren, lagern ein und besorgen neue.",
    leistungen: ["Reifenwechsel", "Einlagerung", "Neureifen"],
  },
  {
    id: "inspektion",
    frage: "Die Inspektion steht an",
    antwort:
      "Inspektion nach Herstellervorgaben, für alle Marken und Baujahre. Mit Markenöl nach Spezifikation und fachgerechter Altölentsorgung.",
    leistungen: ["Inspektion", "Ölwechsel", "Licht-Check"],
  },
  {
    id: "klima",
    frage: "Die Klimaanlage kühlt nicht mehr",
    antwort: "Wir prüfen das Kältemittel, reinigen und warten die Anlage.",
    leistungen: ["Klimaservice"],
  },
  {
    id: "karosserie",
    frage: "Kratzer, Delle oder Unfallschaden",
    antwort:
      "Vom kleinen Lackschaden per Smart-Repair bis zur Unfallinstandsetzung mit Karosserie- und Lackarbeiten.",
    leistungen: ["Smart-Repair", "Karosserie", "Lackierung", "Unfallinstandsetzung"],
  },
  {
    id: "nachruesten",
    frage: "Ich möchte etwas nachrüsten",
    antwort:
      "Anhängerkupplung, Standheizung, Zusatzscheinwerfer oder Tuning: Wir beraten, besorgen und bauen ein.",
    leistungen: ["Anhängerkupplung", "Standheizung", "Zubehör", "Tuning"],
  },
];

export type Gruppe = { id: string; titel: string; eintraege: { name: string; text: string }[] };

// Alle 22 Leistungen der alten Seite, in vier Gruppen sortiert und neu formuliert.
export const LEISTUNGEN: Gruppe[] = [
  {
    id: "wartung",
    titel: "Wartung und Prüfung",
    eintraege: [
      { name: "Inspektion", text: "Nach Herstellervorgaben, alle Marken und Baujahre" },
      { name: "Ölwechsel", text: "Markenöl nach Spezifikation, Altöl wird entsorgt" },
      { name: "HU und AU", text: "Freitags im Haus, Benzin und Diesel" },
      { name: "Bremsen", text: "Eigener Bremsenprüfstand" },
      { name: "Stoßdämpfer", text: "Prüfung und Austausch" },
      { name: "Licht", text: "Scheinwerfer einstellen, Beleuchtung prüfen" },
      { name: "Klimaservice", text: "Prüfen, reinigen, warten" },
      { name: "Reifenservice", text: "Wechsel, Einlagerung, Reparatur, Neukauf" },
    ],
  },
  {
    id: "reparatur",
    titel: "Reparatur und Technik",
    eintraege: [
      { name: "Reparaturen aller Marken", text: "Diagnose und Reparatur, jedes Alter" },
      { name: "Elektrik und Elektronik", text: "Lichtmaschine, Scheinwerfer, Einspritzung" },
      { name: "Motor", text: "Instandsetzung und Service" },
      { name: "Getriebe", text: "Instandsetzung und Reparatur" },
      { name: "Auspuff und Partikelfilter", text: "Reparatur, Nachrüstung, Umbau" },
      { name: "Diesel", text: "Pflege, damit er sparsam und sauber bleibt" },
    ],
  },
  {
    id: "karosserie",
    titel: "Karosserie und Lack",
    eintraege: [
      { name: "Unfallinstandsetzung", text: "Unfallschäden fachgerecht beseitigen" },
      { name: "Karosserie", text: "Von der Schramme bis zum Blechschaden" },
      { name: "Lackierung", text: "Komplett oder in Teilen" },
      { name: "Smart-Repair", text: "Kleine Lackschäden mit wenig Aufwand" },
    ],
  },
  {
    id: "nachruesten",
    titel: "Nachrüsten",
    eintraege: [
      { name: "Anhängerkupplung", text: "Nachrüstung" },
      { name: "Standheizung", text: "Nachrüstung und Wartung" },
      { name: "Zubehör", text: "Vom Zusatzscheinwerfer bis zum Träger, mit Einbau" },
      { name: "Tuning", text: "Tieferlegung, Leistung, Felgen, Optik" },
    ],
  },
];

/** Punkte, die vor dem Go-live mit Thomas Kern geklärt werden müssen. */
export const OFFENE_PUNKTE = [
  "Öffnungszeiten Samstag (alte Seite zeigt den Platzhalter 00:00 bis 00:00 Uhr)",
  "Zuständige Handwerkskammer und Berufsbezeichnung für das Impressum",
  "Eigene Domain und geschäftliche E-Mail-Adresse",
  "Fotos und Videos (siehe Bildliste in KONZEPT.md)",
  "Kurzer Text über Thomas Kern und die Werkstatt (seit wann, wer arbeitet mit)",
];
