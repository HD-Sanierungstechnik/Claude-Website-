# Qualitätscheck vor jeder Abgabe

Typ: Workflow · Quellen: [Q1], [Q2], [eigen]

## Wirkung
- [ ] Die drei Leitfragen ehrlich beantwortet, die schwächste Stelle verbessert ([leitfragen](../prinzipien/leitfragen-und-psychologie.md))
- [ ] Hero in 3 Sekunden verständlich: Wer, was, für wen, nächster Schritt
- [ ] Ein klares Hauptziel, jeder Abschnitt führt dorthin
- [ ] Alle neun Premium-Merkmale erfüllt ([premium-wert](../prinzipien/premium-wert.md))
- [ ] Kein KI-Look ([art-direction](../prinzipien/art-direction-gegen-ki-look.md)), keine Floskeln

## Gestaltung
- [ ] Designsystem einheitlich über alle Abschnitte, keine Brüche
- [ ] Ebenen sauber, Text hinter Ebenen lesbar, Parallax dezent
- [ ] Animationen dezent und mit Zweck; Scroll-Film läuft flüssig, erstes Bild sofort sichtbar
- [ ] Im echten Browser komplett durchgescrollt, alle Texte vollständig sichtbar (nichts abgeschnitten)
- [ ] Alle Bilder konsistent und entsprechen der Realität

## Technik
- [ ] Mobile auf allen Breakpoints getestet (Screenshots vorhanden), inkl. interaktiver Elemente
- [ ] `prefers-reduced-motion` funktioniert, alles ohne JavaScript lesbar
- [ ] Lighthouse Performance, Accessibility, SEO ≥ 90
- [ ] Bilder und Videos komprimiert
- [ ] Formular-Testanfrage erfolgreich angekommen
- [ ] Keine Geheimnisse im Repo (`git grep -i "api_key\|secret"`), `.env` nicht getrackt

## Recht
- [ ] Impressum, Datenschutz, Cookie-Einwilligung (nur wo nötig), Schriften lokal
- [ ] Bild-, Code- und Markenrechte geklärt (Lizenzen von übernommenem Code vermerkt)
