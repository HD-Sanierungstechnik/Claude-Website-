# Website Kfz-Werkstatt Thomas Kern

Eigenständige, statische Website (Astro). Konzept und offene Punkte: [KONZEPT.md](KONZEPT.md).
Alle Fakten (Adresse, Zeiten, Leistungen) stehen an einer Stelle: `src/data/werkstatt.ts`.

## Befehle

```bash
npm install
npm run dev                         # http://localhost:4321
npm run build                       # fertige Seite in dist/
node tools/vorschau.mjs             # Freigabe-Vorschau mit relativen Pfaden in dist-vorschau/
python3 -m http.server 4321 -d dist & node e2e/screenshots.mjs   # Screenshots 375–1440 px + Überlauf-/Konsolenprüfung
```

## Veröffentlichen

`dist/` auf ein beliebiges Hosting hochladen (EU-Standort, HTTPS). Die Seiten heißen `index.html`,
`impressum.html`, `datenschutz.html`, `danke.html`.

**Formular (nur E-Mail):** `dist/anfrage.php` schickt den Auftragszettel per `mail()` an die Werkstatt.
Braucht PHP 8.1+ beim Hoster. Vorher in `public/anfrage.php` Empfänger und Absender (Adresse der eigenen
Domain) eintragen und eine Testanfrage abschicken. Spamschutz: Honigtopf-Feld und Mindestzeit, kein Tracking.
Ohne PHP: `action` im Formular (`src/components/Anfrage.astro`) auf einen EU-Formulardienst umstellen.

## Fotos und Videos einsetzen

Die Platzhalter (`<Platzhalter …>`) beschreiben jeweils das gewünschte Motiv. Echte Bilder als
WebP/AVIF unter `src/assets/` ablegen und mit Astros `<Image>` statt des Platzhalters einbinden.
