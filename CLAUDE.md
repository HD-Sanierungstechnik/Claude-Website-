# CLAUDE.md

Repo für Websites und Werbemittel von HD Sanierungstechnik und deren Kunden.

## Pflichtlektüre vor jeder Design-, Website-, Werbe- oder Videoarbeit

Die Wissensdatenbank liegt in **[docs/wissen/](docs/wissen/README.md)**. Lies zuerst die Übersicht
`docs/wissen/README.md`, dann die Leitfragen, den Projektablauf und die zur Aufgabe passenden
Technik-Dateien. Wende das Wissen aktiv an.

Kurzfassung:

- Immer über menschliche Psychologie entscheiden. Vor der Abgabe fragen:
  **Gefällt das den Menschen wirklich? Würde der Kunde möglichst viel dafür zahlen? Habe ich das Beste rausgeholt?**
- Keine austauschbaren KI-Websites: eigene Art Direction, eigene Tokens, eine Leitidee pro Projekt.
  Vorlagen und Komponenten-Bibliotheken nur als Technikvorlage, nie als fertige Optik.
- Premium heißt: Strategie (ein Ziel), eigenes Design, eigene Bewegung, responsiv, funktioniert wirklich.
- Tiefe durch Ebenen, ruhige Scroll-Animationen, kleine Mikrointeraktionen. Dezent, nie übertrieben.
- In Durchgängen bauen; Änderungen klar begrenzen; fehlende Inhalte melden statt erfinden.
- Echte, konsistente Bilder. KI verbessert, sie fälscht nicht. Keine fremden Marken, Lizenzen prüfen.
- Mobile zuerst testen, `prefers-reduced-motion` respektieren, Performance ≥ 90.
- Werkzeug-, Modell- und Preisangaben in `docs/wissen/werkzeuge/` sind datiert: vor Einsatz per Websuche prüfen.

## Wissensdatenbank pflegen

Neue Transkripte und Lernmaterialien werden nach dem Ablauf in `docs/wissen/README.md`
(Abschnitt „Neue Quelle einarbeiten“) eingearbeitet: kritisch bewerten, keine Dubletten,
Quellenprotokoll in `docs/wissen/quellen/`, Werbung weglassen.

## Sicherheit

- API-Schlüssel (z. B. für Google AI Studio / Gemini API) nur in `.env`. `.env` wird nie committet.
  Vorlage: `.env.example`.
- API-Aufrufe nur serverseitig oder aus Skripten, nie im Frontend.
- Fremde Skills und Code vor Installation bzw. Übernahme lesen.

## Sprache

Kommunikation und Inhalte auf Deutsch, sofern der Kunde nichts anderes wünscht.
