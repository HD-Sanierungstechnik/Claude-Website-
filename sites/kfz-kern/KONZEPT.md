# Kfz-Werkstatt Thomas Kern · Konzept und Art Direction

Stand: 9. Dezember 2026 · Status: erste Fassung zur Freigabe, Fotos und Videos folgen.

## Ziel und Zielgruppe

- **Ein Ziel:** Der Besucher ruft an (oder füllt den Auftragszettel aus). Jeder Abschnitt führt dorthin.
- **Wer kommt:** Autofahrer aus Abenberg und Umgebung, meist mit einem konkreten Problem
  (Warnleuchte, Geräusch, Plakette fällig, Reifenwechsel). Oft auf dem Handy, oft kurz vor oder nach der Arbeit.
- **Was sie fühlen sollen:** „Die kennen sich aus, die sind ehrlich, da rufe ich jetzt an.“
  Keine Autohaus-Glätte, kein Baukasten-Look.

## Leitidee: der Werkstattauftrag

Jede Werkstatt arbeitet mit dem Auftragszettel: Kästchen ankreuzen, Fahrzeug eintragen, unterschreiben.
Die Seite übernimmt dieses vertraute Ding:

- **„Was hat Ihr Auto?“** Kunden wählen ihr Symptom in ihrer Sprache („Die Bremse quietscht“), nicht
  den Fachbegriff. Das Kästchen bekommt ein Kreuz in Kugelschreiberblau. Selbstwirksamkeit statt Leistungsliste.
- **„Genau das anfragen“** kreuzt das passende Kästchen im Auftragszettel unten automatisch an.
- **Der Auftragszettel** ist das Formular: Papier auf Graphit, Abreißrand, Linien statt Kästen.
- **Prüftag Freitag** als eigene Szene mit Monatsscheibe (erinnert an die Plakette, ohne sie nachzubilden).
  Die Scheibe dreht sich beim Scrollen leicht.
- **Notizzettel im Hero** mit Klebestreifen: die wichtigste Besonderheit (HU/AU im Haus) als Ebene vor dem Bild.

## Tokens

| Token | Wert | Warum |
|---|---|---|
| Graphit | `#16191c` / `#101214` | Werkstattboden, ruhig, hochwertig |
| Auftragspapier | `#eef0ec` / `#f8f9f6` | kühles Papier, bewusst kein Cremeweiß |
| Signalgelb | `#f6c500` | Bodenmarkierung an der Hebebühne; **nur für Handlungen** (Anrufen, Absenden) |
| Kugelschreiberblau | `#2447a8` | nur für „Ausgefülltes“: Kreuze, Eingaben, Fokus |
| Schrift | Archivo (variabel, schmal 62 % für Überschriften, normal für Text) | technisch, kräftig, gut lesbar; lokal gehostet |
| Zahlen/Zeiten | IBM Plex Mono 500 | Telefonnummer, Öffnungszeiten, Formularkopf |
| Bewegung | 180 ms Hover, 700 ms Einblendung, eine Kurve | ruhig; `prefers-reduced-motion` schaltet alles ab |

Bewusst vermieden: Cremeweiß + Serif + Rostrot, Verläufe, Glas-Karten, drei Icon-Karten, Emoji,
Floskeln, zentrierter Hero mit zwei gleichen Buttons, nummerierte Mono-Überschriften über jedem Abschnitt.

## Aufbau

1. **Hero:** „Quietscht’s? Leuchtet’s? Plakette fällig?“, ein großer Anruf-Button mit Nummer,
   Live-Status (geöffnet/geschlossen, Zeitzone Berlin), Video-Platzhalter, Notiz „Freitag ist Prüftag“.
2. **Was hat Ihr Auto?** Acht Anliegen als ankreuzbare Liste, funktioniert ohne JavaScript (`<details>`).
3. **22 Leistungen** in vier Gruppen, wie ein Teileverzeichnis.
4. **Freitag ist Prüftag:** HU/AU im Haus.
5. **Eine Werkstatt mit Namen:** Thomas Kern und die Werkstatt (Fotos und Text folgen).
6. **So finden Sie uns:** Adresse, Route, Öffnungszeiten mit „heute“-Markierung.
7. **Auftragszettel:** Anfrage per E-Mail.
8. Fußzeile, Impressum, Datenschutz. Auf dem Handy erscheint unten eine Leiste „Anrufen / Anfrage“,
   sobald der Anruf-Button im Hero aus dem Bild ist.

## Faktenbasis

Alle Fakten stammen aus der bisherigen Seite (Startseite und Impressum) und stehen zentral in
`src/data/werkstatt.ts`. Korrigiert gegenüber der alten Seite: Tippfehler („Wilkommen“, „Reperatuen“),
der falsche Samstags-Eintrag „00:00 bis 00:00 Uhr“ (jetzt sichtbar „wird ergänzt“), doppelte Leistungen
zusammengefasst, AUTOFIT-Logo und Maskottchen entfernt, veraltete Paragrafenangaben weggelassen.

## Offen, vor dem Go-live mit Thomas Kern klären

- [ ] Öffnungszeiten Samstag
- [ ] Handwerkskammer und Berufsbezeichnung (Impressum)
- [ ] Domain und geschäftliche E-Mail-Adresse (heute Hotmail), Absender in `public/anfrage.php`
- [ ] Hosting-Anbieter (für Datenschutzerklärung); Datenschutz rechtlich prüfen lassen
- [ ] Kurzer Text über Werkstatt und Team (seit wann, wer arbeitet mit)
- [ ] Freigabe der Formulierungen „Ein Ansprechpartner“ und „Wer hier anruft, redet mit der Werkstatt“
- [ ] Echte Google-Bewertungen? Nur echte, mit Quelle, keine erfundenen
- [ ] Testanfrage über das Formular auf dem echten Hosting abschicken und Eingang prüfen

## Bildliste (für Fotograf oder Handy-Fotos)

| Wo | Motiv | Format |
|---|---|---|
| Hero | Video 6 bis 10 s ohne Ton: Tor geht auf, Licht an, Auto auf der Hebebühne, Thomas Kern bei der Arbeit (nicht gestellt). Alternativ Foto | 4:5, min. 1600 px |
| Werkstatt | Porträt Thomas Kern, Blick in die Kamera, Arbeitskleidung, Licht vom Tor | 4:5 |
| Werkstatt | Detail: Hände an Bremsscheibe oder Diagnosegerät | 1:1 |
| Werkstatt | Innenraum mit Hebebühne, aufgeräumt | 3:2 |
| Anfahrt | Außenansicht von der Straße: Einfahrt, Schild, Tor | 16:9 |

Einheitlicher Look: Tageslicht, eher kühl, echte Werkstatt, keine Stockfotos mit Models.
KI darf Licht und Schärfe verbessern, aber nichts hinzufügen (siehe `docs/wissen/`).
