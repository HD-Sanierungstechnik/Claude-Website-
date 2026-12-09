# Website Kfz-Werkstatt Thomas Kern

Eigenständige, statische Website (Astro). Konzept und offene Punkte: [KONZEPT.md](KONZEPT.md).
Alle Fakten (Adresse, Zeiten, Leistungen) stehen an einer Stelle: `src/data/werkstatt.ts`.

## Befehle

```bash
npm install
npm run dev                         # http://localhost:4321
npm run build                       # fertige Seite in dist/
node tools/vorschau.mjs             # Freigabe-Vorschau mit relativen Pfaden in dist-vorschau/
python3 -m http.server 4321 -d dist & node e2e/screenshots.mjs   # Screenshots aller Seiten + Prüfung auf Überlauf, Konsolenfehler, tote Links
npm run video -- <datei> <name>     # Video für die Website aufbereiten (siehe unten)
```

## Seiten

| Seite | Datei | Zweck |
|---|---|---|
| Start `/` | `src/pages/index.astro` | Ankommen, Vertrauen, Überblick |
| Leistungen `/leistungen/` | `src/pages/leistungen.astro` | Alle 22 Leistungen in 4 Kapiteln, jede direkt anfragbar |
| HU & AU `/hu-au/` | `src/pages/hu-au.astro` | Der Prüftag am Freitag, Schritt für Schritt |
| Werkstatt `/werkstatt/` | `src/pages/werkstatt.astro` | Film, Mensch, Filmstreifen, Bildessay |
| Kontakt `/kontakt/` | `src/pages/kontakt.astro` | Anrufen, Anfrage, Anfahrt |

Dazu `404`, `danke`, `impressum`, `datenschutz`. Navigation und Seitenliste: `src/data/seiten.ts`.
Anfrage-Links mit Vorauswahl: `/kontakt/?anliegen=bremsen#anfrage` (ids siehe `werkstatt.ts`).

## Veröffentlichen

`dist/` auf ein beliebiges Hosting hochladen (EU-Standort, HTTPS). Jede Seite liegt als
`ordner/index.html`, die 404-Seite als `404.html` (beim Hoster als Fehlerseite eintragen).
Vorher in `astro.config.mjs` die echte Domain bei `site` eintragen (Canonical, Sitemap, OG-Bild).

**Formular (nur E-Mail):** `dist/anfrage.php` schickt den Auftragszettel per `mail()` an die Werkstatt.
Braucht PHP 8.1+ beim Hoster. Vorher in `public/anfrage.php` Empfänger und Absender (Adresse der eigenen
Domain) eintragen und eine Testanfrage abschicken. Spamschutz: Honigtopf-Feld und Mindestzeit, kein Tracking.
Ohne PHP: `action` im Formular (`src/components/Anfrage.astro`) auf einen EU-Formulardienst umstellen.

## Videos austauschen oder ergänzen

Alle Videos liegen in `public/medien/videos/<name>/` (1920 und 1280 als MP4 + WebM, bei Stimmungsvideos
zusätzlich `hoch` für Handys, `poster.jpg/webp`, optional `untertitel.de.vtt`). Eintrag und Platz auf der
Seite stehen in `src/data/medien.ts`. Der Build bricht ab, wenn eine Datei fehlt.

```bash
# Stimmungsvideo (stumm, Schleife, 8–12 s)
npm run video -- ~/Aufnahmen/halle.mov halle --von 2 --bis 12
# Werkstattfilm mit Ton und Bedienelementen
npm run video -- ~/Aufnahmen/film.mov werkstattfilm --art film
```

Das Werkzeug (braucht `ffmpeg`) komprimiert, erzeugt Standbild und Hochformat und gibt den passenden
Eintrag für `medien.ts` aus. Unter gleichem Namen überschreiben ersetzt ein Video überall.
`PLAETZE` in `medien.ts` legt fest, welches Video wo läuft; `filmstreifen: true` zeigt es auf der
Werkstatt-Seite im Filmstreifen. Untertitel: WebVTT-Datei `untertitel.de.vtt` in den Ordner legen und
`untertitel: true` setzen. Hintergrundvideos laufen nie mit Ton; bei „Bewegung reduzieren“ und
Datensparmodus bleibt das Standbild stehen.

## Fotos einsetzen

Alle Fotos (`src/assets/bilder/`) und Videos stammen aus einer einzigen Pexels-Serie (freie Lizenz) und
sind als Symbolbilder gekennzeichnet. Die Personen sind Modelle, nicht Thomas Kern. Für echte Aufnahmen
die Dateien unter gleichem Namen und ähnlichem Bildausschnitt ersetzen (JPG, Astro erzeugt WebP).
Danach die Symbolbild-Hinweise (Footer, Bildunterschriften, `symbolbild` in `medien.ts`) anpassen.
