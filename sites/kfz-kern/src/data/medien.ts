// Zentrale Medienverwaltung: alle Videos der Website.
//
// Neues Video einbinden:
//   1. npm run video -- <datei> <name> [--art film] [--von 2 --bis 12]   (siehe tools/video.mjs)
//      legt public/medien/videos/<name>/ mit allen Fassungen und dem Vorschaubild an
//   2. hier unter VIDEOS einen Eintrag mit demselben Namen ergänzen (das Werkzeug gibt ihn aus)
//   3. optional: unter PLAETZE einem festen Platz zuweisen; mit filmstreifen: true erscheint es
//      automatisch im Filmstreifen auf der Seite Werkstatt
//   Untertitel: untertitel.de.vtt in den Ordner legen und untertitel: true setzen.
// Fehlt eine Datei, bricht der Bau mit einer Meldung ab, statt eine kaputte Seite zu veröffentlichen.

import { existsSync } from "node:fs";
import { join } from "node:path";

export type Video = {
  /** stimmung: stumm, Loop, ohne Steuerung (Hintergrund). film: startet nie von selbst, mit Steuerung und Ton */
  art: "stimmung" | "film";
  titel: string;
  beschreibung: string;
  /** Format des Originals */
  format: "16:9" | "9:16";
  /** gibt es eine Handy-Fassung hoch.mp4 (nur bei Quer-Videos) */
  hochformat: boolean;
  /** Länge in Sekunden */
  dauer: number;
  /** welcher Bildteil sichtbar bleibt, wenn beschnitten wird (CSS object-position) */
  ausschnitt?: string;
  /** im Filmstreifen auf /werkstatt/ zeigen */
  filmstreifen?: boolean;
  /** untertitel.de.vtt liegt im Ordner */
  untertitel?: boolean;
  /** Pexels-Symbolbild statt eigener Aufnahme */
  symbolbild?: boolean;
  /** Datum der Aufnahme oder Veröffentlichung (für Suchmaschinen) */
  datum: string;
};

export const VIDEOS = {
  werkstattfilm: {
    art: "film",
    titel: "Ein Vormittag in der Halle",
    beschreibung: "Unter der Hebebühne: Fehlersuche mit der Handlampe, Blick auf Achse und Unterboden.",
    format: "16:9", hochformat: false, dauer: 34, ausschnitt: "55% 40%", filmstreifen: true, symbolbild: true, datum: "2026-12-09",
  },
  "unter-der-buehne": {
    art: "stimmung",
    titel: "Unter der Bühne",
    beschreibung: "Das Auto hängt oben, darunter wird geschaut, was es hat.",
    format: "9:16", hochformat: false, dauer: 10, filmstreifen: true, symbolbild: true, datum: "2026-12-09",
  },
  handlampe: {
    art: "stimmung",
    titel: "Mit der Handlampe",
    beschreibung: "Licht dahin, wo das Problem sitzt.",
    format: "16:9", hochformat: true, dauer: 10, ausschnitt: "60% 50%", filmstreifen: true, symbolbild: true, datum: "2026-12-09",
  },
  gegenlicht: {
    art: "stimmung",
    titel: "Feierabend",
    beschreibung: "Wenn das Auto wieder läuft.",
    format: "9:16", hochformat: false, dauer: 10, filmstreifen: true, symbolbild: true, datum: "2026-12-09",
  },
  funken: {
    art: "stimmung",
    titel: "Karosseriearbeit",
    beschreibung: "Schleifen, bis die Kante wieder stimmt.",
    format: "16:9", hochformat: true, dauer: 6, filmstreifen: true, symbolbild: true, datum: "2026-12-09",
  },
  halle: {
    art: "stimmung",
    titel: "Die Halle am Morgen",
    beschreibung: "Werkstatthalle im Gegenlicht, ein Auto auf der Hebebühne.",
    format: "16:9", hochformat: true, dauer: 10, ausschnitt: "60% 40%", symbolbild: true, datum: "2026-12-09",
  },
  fenster: {
    art: "stimmung",
    titel: "Am Fenster",
    beschreibung: "Ruhiges Licht durch die Hallenfenster.",
    format: "16:9", hochformat: true, dauer: 9, symbolbild: true, datum: "2026-12-09",
  },
} satisfies Record<string, Video>;

export type VideoId = keyof typeof VIDEOS;

/** Feste Plätze auf den Seiten. Ein anderes Video auf einen Platz legen = hier den Namen tauschen. */
export const PLAETZE = {
  startHero: "halle",
  startFilmband: "handlampe",
  startAbschluss: "fenster",
  leistungenKarosserie: "funken",
  werkstattHero: "werkstattfilm",
} satisfies Record<string, VideoId>;

const ORDNER = "/medien/videos";

export type Quellen = {
  id: VideoId;
  video: Video;
  gross: { mp4: string; webm: string };
  klein: { mp4: string; webm: string };
  hoch?: { mp4: string; webm: string };
  poster: string;
  posterWebp: string;
  untertitel?: string;
};

/** Alle Dateipfade eines Videos. Prüft beim Bau, dass jede Datei wirklich da ist. */
export function quellen(id: VideoId): Quellen {
  const video: Video = VIDEOS[id];
  if (!video) throw new Error(`Video „${id}“ steht nicht in src/data/medien.ts`);
  const p = (d: string) => `${ORDNER}/${id}/${d}`;
  const q: Quellen = {
    id, video,
    gross: { mp4: p("1920.mp4"), webm: p("1920.webm") },
    klein: { mp4: p("1280.mp4"), webm: p("1280.webm") },
    hoch: video.hochformat ? { mp4: p("hoch.mp4"), webm: p("hoch.webm") } : undefined,
    poster: p("poster.jpg"),
    posterWebp: p("poster.webp"),
    untertitel: video.untertitel ? p("untertitel.de.vtt") : undefined,
  };
  const fehlend = [q.gross.mp4, q.gross.webm, q.klein.mp4, q.klein.webm, q.poster, q.posterWebp, q.hoch?.mp4, q.hoch?.webm, q.untertitel]
    .filter((d): d is string => !!d)
    .filter((d) => !existsSync(join(process.cwd(), "public", d)));
  if (fehlend.length) throw new Error(`Video „${id}“: Dateien fehlen in public/: ${fehlend.join(", ")}. Mit npm run video erzeugen.`);
  return q;
}

export const dauerText = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Daten für den Film-Player (als data-film an einem Knopf) */
export function playerDaten(id: VideoId) {
  const q = quellen(id);
  return JSON.stringify({
    titel: q.video.titel,
    poster: q.poster,
    gross: [q.gross.webm, q.gross.mp4],
    klein: [q.klein.webm, q.klein.mp4],
    untertitel: q.untertitel ?? null,
    ton: q.video.art === "film",
  });
}
