# Website Kfz-Werkstatt Thomas Kern

Eigenständige, statische Website (Astro). Konzept und offene Punkte: [KONZEPT.md](KONZEPT.md).
Alle Fakten (Adresse, Zeiten, Leistungen) stehen an einer Stelle: `src/data/werkstatt.ts`.

## Befehle

```bash
npm install
npm run dev                         # http://localhost:4321
npm run build                       # fertige Seite in dist/
node tools/vorschau.mjs             # Freigabe-Vorschau mit relativen Pfaden in dist-vorschau/
python3 -m http.server 4321 -d dist & node e2e/screenshots.mjs   # Screenshots (z. B. node e2e/screenshots.mjs http://localhost:4321/ 1440,768,390) + Überlauf-/Konsolenprüfung
```

## Veröffentlichen

`dist/` auf ein beliebiges Hosting hochladen (EU-Standort, HTTPS). Die Seiten heißen `index.html`,
`impressum.html`, `datenschutz.html`, `danke.html`.

**Formular (nur E-Mail):** `dist/anfrage.php` schickt den Auftragszettel per `mail()` an die Werkstatt.
Braucht PHP 8.1+ beim Hoster. Vorher in `public/anfrage.php` Empfänger und Absender (Adresse der eigenen
Domain) eintragen und eine Testanfrage abschicken. Spamschutz: Honigtopf-Feld und Mindestzeit, kein Tracking.
Ohne PHP: `action` im Formular (`src/components/Anfrage.astro`) auf einen EU-Formulardienst umstellen.

## Fotos und Videos einsetzen

Alle Fotos (`src/assets/bilder/`) und Videos (`public/media/`) stammen aus einer einzigen Pexels-Serie
(freie Lizenz) und sind im Footer als Symbolbilder gekennzeichnet. Die Personen sind Modelle, nicht
Thomas Kern. Für echte Aufnahmen die Dateien unter gleichem Namen und ähnlichem Bildausschnitt ersetzen:
Fotos als JPG in `src/assets/bilder/` (Astro erzeugt WebP), Videos als H.264-MP4 ohne Ton, 8–12 s,
Hero in 1920 px quer (`halle.mp4`) und 720 px hoch (`halle-hoch.mp4`), jeweils mit Standbild als JPG.
Welche Motive fehlen, steht in `KONZEPT.md`. Danach den Symbolbild-Hinweis in `Footer.astro` und `Intro.astro` anpassen.
