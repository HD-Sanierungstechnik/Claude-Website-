# Qualitätscheck vor jeder Abgabe

Typ: Workflow · Quellen: [Q1], [Q2], [Q7], [eigen]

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

## Auffindbarkeit (Google und KI-Antworten) [Q7.12]
- [ ] Leistungen, Einzugsgebiet und Preise (wo es sie gibt) als Text, nicht nur im Bild oder erst per JavaScript
- [ ] Firmenname und Leistung im ersten Satz jeder Leistungsseite
- [ ] Wichtige Seiten mit `curl` als KI-Crawler abgerufen (z. B. GPTBot, ClaudeBot, PerplexityBot): Status 200, kein `noindex`, keine Bot-Sperre des Hosters; ob KI-Crawler erlaubt sind, entscheidet der Kunde
- [ ] `LocalBusiness`-Schema mit denselben Daten wie im Google-Unternehmensprofil (Name, Adresse, Telefon)
- [ ] Keine widersprüchlichen Angaben auf alten Seiten; tote URLs umgeleitet
- [ ] `llms.txt` nur optional: brachte in den Daten der Quelle kaum etwas

## Recht
- [ ] Impressum, Datenschutz, Cookie-Einwilligung (nur wo nötig), Schriften lokal
- [ ] Bild-, Code- und Markenrechte geklärt (Lizenzen von übernommenem Code vermerkt)
