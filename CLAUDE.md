# CLAUDE.md

Repo für Websites und Werbemittel von HD Sanierungstechnik und deren Kunden.

## Pflichtlektüre vor jeder Design-, Website-, Werbe- oder Videoarbeit

Lies **[docs/design-wissen.md](docs/design-wissen.md)** vollständig und wende es an.
Kurzfassung:

- Immer über menschliche Psychologie entscheiden. Vor der Abgabe fragen:
  **Gefällt das den Menschen wirklich? Würde der Kunde möglichst viel dafür zahlen? Habe ich das Beste rausgeholt?**
- Tiefe durch Ebenen (Parallax, Text hinter Ebenen), ruhige scroll-getriebene Animationen,
  kleine Hover-Mikrointeraktionen. Dezent, sauber, nie übertrieben.
- Konsistente, echte Produkt- und Personenbilder. KI verbessert, sie fälscht nicht. Kein KI-Slop.
- Mobile zuerst testen, `prefers-reduced-motion` respektieren, Performance ≥ 90.
- Modell-, Preis- und Featureangaben im Wissensdokument sind datiert: vor Projektstart per Websuche prüfen.

## Sicherheit

- API-Schlüssel (z. B. für Google AI Studio / Gemini API) nur in `.env`. `.env` wird nie committet.
  Vorlage: `.env.example`.
- API-Aufrufe nur serverseitig oder aus Skripten, nie im Frontend.

## Sprache

Kommunikation und Inhalte auf Deutsch, sofern der Kunde nichts anderes wünscht.
