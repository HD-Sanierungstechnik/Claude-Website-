# Design- und Entwicklungswissen

Interner Leitfaden für **jedes** Kundenprojekt: Websites, Landingpages, Werbung, Kurzvideos.
Gilt auch für die eigene Website von HD Sanierungstechnik.

Stand: 9. Dezember 2026. Abschnitte mit Modell-, Preis- oder Feature-Angaben veralten schnell und
müssen vor Projektstart per Websuche neu geprüft werden.

---

## 0. Die drei Leitfragen (vor, während und nach jeder Arbeit)

Jede Entscheidung wird über menschliche Psychologie begründet, nicht über Technik.

1. **Gefällt das den Menschen wirklich?** Nicht: „Ist es technisch beeindruckend?“, sondern: Fühlt sich
   ein echter Besucher in den ersten 3 Sekunden angesprochen, versteht er das Angebot, vertraut er?
2. **Würde der Kunde möglichst viel dafür zahlen?** Wirkt das Ergebnis wie eine Premium-Agentur-Arbeit
   oder wie ein Baukasten? Wahrgenommener Wert entsteht durch Sorgfalt im Detail, nicht durch Menge.
3. **Habe ich das Beste rausgeholt?** Vor der Abgabe eine Runde bewusst kritisch durchgehen: Was ist
   die schwächste Stelle? Die wird verbessert, bevor abgegeben wird.

Psychologische Hebel, die wir bewusst einsetzen:

| Hebel | Was es heißt | Konkrete Umsetzung |
|---|---|---|
| Erster Eindruck (Halo-Effekt) | Die ersten Sekunden färben das Urteil über alles danach | Hero-Bereich mit Tiefe, klare Headline, ein einziger klarer Call-to-Action |
| Vertrauen | Echte Belege schlagen schöne Behauptungen | Echte Fotos, echte Projekte, Bewertungen, Zertifikate, Gesichter des Teams |
| Neugier / Belohnung | Scrollen soll sich lohnen | Inhalte entfalten sich beim Scrollen, kleine Überraschungen (Hover, Ebenen) |
| Kognitive Leichtigkeit | Was leicht zu lesen ist, wirkt glaubwürdiger | Große Typografie, viel Weißraum, kurze Sätze, eine Idee pro Abschnitt |
| Verlustangst / Dringlichkeit | Schaden wird schlimmer, wenn man wartet | Nur ehrlich einsetzen (z. B. „Wasserschaden breitet sich aus“), nie mit Fake-Countdowns |
| Kontrast Vorher/Nachher | Das Gehirn liebt sichtbare Veränderung | Vorher/Nachher-Ebenen, Slider, Scroll-Übergänge |

---

## 1. Tiefe und Ebenen (Layering) statt flacher Fotos

**Grundsatz:** Tiefe ist das, was eine Seite hochwertig wirken lässt. Ein flaches Foto ohne Bewegung
wirkt flach. Ein Bild, das in Ebenen zerlegt ist, die sich unterschiedlich bewegen, wirkt wie eine Bühne.

So wird ein Bild aufgebaut (von hinten nach vorne):

1. **Hintergrund** (Himmel, Landschaft, Raum)
2. **Mittelgrund** (Berge, Gebäude, Wände)
3. **Text-Ebene** (Headline liegt *zwischen* den Ebenen)
4. **Motiv** (Person, Produkt, Haus)
5. **Vordergrund** (Steine, Gras, Werkzeug, Staubpartikel)

Regeln:

- Jede Ebene ist ein **transparentes PNG (oder WebP/AVIF mit Alpha)** im **gleichen Format und
  Bildausschnitt**, damit die Ebenen pixelgenau übereinander liegen.
- Ebenen bewegen sich beim Scrollen **unterschiedlich schnell** (Parallax): hinten langsam, vorne
  schneller. Typische Faktoren: Hintergrund 0.1 bis 0.2, Mittelgrund 0.3 bis 0.5, Vordergrund 0.8 bis 1.2.
- Dezent bleiben: Verschiebungen von wenigen Prozent der Höhe reichen. Zu starkes Parallax wirkt billig
  und kann Übelkeit auslösen.
- Ebenen getrennt einfärbbar halten: Hintergrund auf „Goldene Stunde“ oder „Abend“ ändern, ohne dass
  sich Motiv oder Text ändern. Das ermöglicht Varianten (Tageszeiten, Farbwelten) ohne Neuproduktion.
- Ebenen-Assets werden einmal erzeugt und dann wiederverwendet (Website, Ads, Social, Video).

### Text hinter Ebenen

Eine Headline, die *hinter* dem Motiv liegt (z. B. hinter einer Person oder hinter Bergen), ist einer
der stärksten Premium-Effekte. Umsetzung: Text-Element im DOM zwischen Mittelgrund und Motiv,
`z-index` entsprechend, Motiv als freigestelltes PNG darüber.

Wichtig:
- Der Text muss trotzdem **lesbar** bleiben. Das Motiv darf höchstens einen kleinen Teil der Buchstaben
  verdecken, nie das Schlüsselwort.
- Der Text ist echter HTML-Text (SEO, Barrierefreiheit, Übersetzbarkeit), kein Bild.
- Beim Scrollen kann Text hinter eine Ebene „wegtauchen“ oder ausblenden und neuer Text auftauchen.

---

## 2. Scroll-getriebene Animationen

**Ziel:** Die Seite erzählt beim Scrollen eine Geschichte. Nicht übertrieben, sondern ruhig und sauber.
Sie darf sich nicht „mit KI zusammengeklickt“ anfühlen.

Bausteine:
- **Zoom in die Szene:** Beim Scrollen fährt die Kamera in das Ebenen-Bild hinein, Ebenen bewegen sich
  unterschiedlich, Farben ändern sich (z. B. Lichter im Haus gehen an).
- **Text-Einblendungen:** Text kommt sauber herein (Fade + leichte Bewegung von 16 bis 32 px), eine
  Zeile nach der anderen, nicht alles gleichzeitig.
- **Szenenwechsel:** Abschnitte mit eigener Farbwelt; Hintergrundfarbe und Textfarbe gehen weich über.
- **Sticky-Szenen:** Ein Abschnitt bleibt stehen, während darin Inhalte wechseln (gut für Ablauf-Schritte).

Technik (Reihenfolge der Bevorzugung):
1. **CSS Scroll-driven Animations** (`animation-timeline: scroll()` / `view()`) wo vom Browser unterstützt,
   mit Fallback. Vor Einsatz den aktuellen Browser-Support prüfen.
2. **IntersectionObserver** für einfache Einblendungen.
3. **GSAP + ScrollTrigger** oder Lenis für komplexe, getaktete Szenen.

Pflicht bei jeder Animation:
- Nur `transform` und `opacity` animieren (flüssig, keine Layout-Neuberechnung).
- `prefers-reduced-motion: reduce` respektieren: Parallax und Zoom aus, Inhalte sofort sichtbar.
- Inhalte dürfen **nie** nur durch Animation erreichbar sein. Ohne JavaScript ist alles lesbar.
- Ziel 60 fps auf einem Mittelklasse-Handy. Lighthouse Performance ≥ 90, LCP < 2,5 s.

Hinweis: Im Video wird ein externer Skill namens „ScrollCraft“ eines Drittanbieters erwähnt. Den haben
wir nicht und brauchen ihn nicht. Seine Prinzipien sind in diesem Dokument (Abschnitte 1 bis 5)
beschrieben.

---

## 3. Hover- und Mikrointeraktionen

Kleine Dinge machen den Unterschied zwischen „ok“ und „wow“:
- Beim Überfahren eines Produkts oder einer Karte passiert etwas Kleines: leichtes Anheben,
  eine Ebene bewegt sich, ein Detail erscheint (im Video: Frucht taucht neben der Dose auf).
- Buttons reagieren spürbar (Farbe, leichte Skalierung 1.02 bis 1.05, Schatten).
- Cursor-abhängige Mini-Parallax im Hero (Ebenen folgen der Maus um wenige Pixel), nur Desktop.
- Dauer 150 bis 300 ms, Easing `ease-out` bzw. eine sanfte Cubic-Bezier-Kurve.
- Auf Touch-Geräten gibt es kein Hover: jede Hover-Info muss auch ohne Hover erreichbar sein.

---

## 4. Konsistenz von Produkt- und Personenbildern

- Ein Produkt oder eine Person sieht auf **jedem** Bild der Seite gleich aus: gleiche Form, Farbe,
  Details, Beschriftung, gleiches Gesicht.
- Aus wenigen echten Referenzfotos (auch Handyfotos, verschiedene Winkel) lassen sich mit aktueller
  Bild-KI studioähnliche Aufnahmen, neue Winkel, Farbvarianten und Lichtstimmungen erzeugen.
- Einheitlicher Look über die ganze Seite: gleiche Lichtrichtung, gleiche Farbtemperatur, gleicher Stil.
- Jedes KI-Bild wird mit dem Original verglichen. Weicht ein Detail ab (Logo, Text, Proportionen,
  Gesicht), wird es verworfen.

---

## 5. Typografie und Abstände

- Maximal **zwei Schriftfamilien** (eine Display-Schrift für Headlines, eine gut lesbare für Fließtext).
- Große, selbstbewusste Headlines (Desktop oft 56 bis 120 px, mit `clamp()` responsiv).
- Fließtext 16 bis 20 px, Zeilenlänge 50 bis 75 Zeichen, Zeilenhöhe 1.5 bis 1.7.
- Abstände aus einer festen Skala (z. B. 4/8/12/16/24/32/48/64/96/128 px). Großzügiger Weißraum
  wirkt teuer, Enge wirkt billig.
- Farbkontrast nach WCAG AA (4.5:1 für Text), auch bei Text über Bildern (ggf. Verlauf/Schatten).
- Eine klare visuelle Hierarchie pro Abschnitt: eine Hauptaussage, ein Call-to-Action.
- Schriften selbst hosten (DSGVO), kein direkter Abruf von Google Fonts.

---

## 6. Workflow mit Bild-KI

### Stand 9. Dezember 2026 (vor Projektstart neu prüfen)

Das Video nennt Googles Bildmodell **„Nano Banana 3“**. Per Websuche bestätigt:
- Allgemein verfügbar seit **8. Dezember 2026**; für Entwickler über die **Gemini API in Google AI Studio**
  (laut Google-Cloud-Doku Modell-ID `gemini-nano-banana-3`).
- Funktionen laut Google und Presse: Bild in **Ebenen zerlegen** (Hintergrund, Objekte, Text, verdeckte
  Bereiche werden ergänzt), **transparente Hintergründe**, gezieltes Isolieren und Umfärben einzelner
  Objekte, **Subjekt-/Produktkonsistenz** über mehrere Bilder, mehrere Referenzbilder, editierbare
  SVG-Ausgabe.
- Auflösung: Die Doku nennt 1K, 2K, 4K und **8K**. Laut 9to5Google sind 1K und 2K nativ und 8K
  wird **hochskaliert**. 8K also als Upscale verstehen.
- Alle Ausgaben tragen ein unsichtbares **SynthID-Wasserzeichen** und **C2PA-Content-Credentials**.
- Preis pro Bild war in den gelesenen Quellen nicht angegeben; vor Einsatz aktuelle Preisliste prüfen.

Quellen: [9to5Google, 08.12.2026](https://9to5google.com/2026/12/08/nano-banana-3-launch/),
[Google Blog](https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/),
[Google Cloud Doku](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3).

### Ablauf

1. **Briefing und Richtung festlegen:** Zielgruppe, Gefühl, Farbwelt, 2 bis 3 Referenzseiten.
   Richtung vom Kunden freigeben lassen, bevor Assets erzeugt werden.
2. **Echte Ausgangsbilder sammeln:** Produktfotos, Projektfotos, Teamfotos. KI verbessert echte Bilder,
   sie ersetzt sie nicht.
3. **Ebenen erzeugen:** Bild per API in Ebenen zerlegen lassen, als transparente PNGs speichern
   (Benennung z. B. `hero-01-hintergrund.png`, `hero-02-mittelgrund.png`, `hero-03-motiv.png`,
   `hero-04-vordergrund.png`).
4. **Prüfen:** Liegen die Ebenen pixelgenau übereinander? Ränder sauber? Motiv unverändert (Gesicht,
   Logo, Produktdetails)?
5. **Optimieren:** In WebP/AVIF umwandeln, mehrere Größen (`srcset`), Hero-Ebenen eher 2K als 8K;
   8K nur für Druck oder große Displays.
6. **Einbauen und animieren** (Abschnitte 1 bis 3).
7. **Mobile testen** (Abschnitt 7) und **Qualitätscheck** (Abschnitt 9).

### API-Schlüssel: Sicherheit

- Der API-Schlüssel steht **ausschließlich in `.env`** (z. B. `GOOGLE_AI_STUDIO_API_KEY=`).
- `.env` steht in `.gitignore` und wird **nie committet**, nie in Chats, Screenshots, Code oder
  Frontend-Bundles eingefügt. Im Repo liegt nur `.env.example` mit leerem Platzhalter.
- API-Aufrufe nur aus Skripten oder dem Server, nie aus dem Browser.
- Abrechnungslimit im Google-Konto setzen. Bei Verdacht auf Leck: Schlüssel sofort widerrufen und neu
  erzeugen.

---

## 7. Mobile zuerst testen

Mehr als die Hälfte der Besucher kommt per Handy, bei Handwerk und Notfällen (z. B. Wasserschaden)
deutlich mehr. Pflicht bei jedem Projekt:
- Testen mindestens auf 375 px (kleines iPhone), 390/430 px und Tablet 768 px, plus Desktop.
- Automatisierte Screenshots mit Playwright für alle Breakpoints, Animationen dabei durchscrollen.
- Ebenen-Szenen auf Mobil vereinfachen: weniger Ebenen, weniger Bewegung, kleinere Bilder.
- Telefonnummer und Hauptbutton auf Mobil immer mit dem Daumen erreichbar (Click-to-Call).
- Keine horizontalen Scrollbalken, keine abgeschnittene Headline.

---

## 8. Warnungen: Was wir niemals tun

- **Keine Produkt- oder Ergebnisfälschung.** KI darf Licht, Winkel, Auflösung, Hintergrund verbessern.
  Sie darf nicht zeigen, was es nicht gibt: keine erfundenen Produktmerkmale, keine erfundenen
  Referenzprojekte, keine geschönten Vorher/Nachher-Bilder, keine erfundenen Kundenbewertungen oder Team-
  mitglieder. Das zerstört Vertrauen und ist rechtlich riskant (UWG, irreführende Werbung).
- **Kein KI-Slop.** Merkmale, die sofort „KI“ schreien: verzerrte Hände, unlesbarer Text im Bild,
  Plastikhaut, übersättigte Farben, generische Stockgesichter, inkonsistente Details, austauschbare
  Floskeln („innovativ“, „maßgeschneidert“, „Ihr Partner für …“). Lieber ein echtes, gutes Foto als
  zehn glatte KI-Bilder.
- **Kein Effekt um des Effekts willen.** Jede Animation muss die Botschaft stärken. Wenn sie ablenkt
  oder die Seite langsamer macht, fliegt sie raus.
- **Vertrauen = Conversion.** Eine schöne Seite, der man nicht glaubt, verkauft nichts.
- **Personen:** Nur echte Personen mit deren Einwilligung abbilden; Personen nie ohne Zustimmung
  per KI verändern oder in andere Szenen setzen.
- **Kennzeichnung:** Wo Bilder stark KI-bearbeitet sind und es für den Kunden relevant ist (z. B.
  Visualisierung eines geplanten Ergebnisses), ehrlich kennzeichnen („Visualisierung“).

---

## 9. Qualitätscheck vor jeder Abgabe

- [ ] Die drei Leitfragen (Abschnitt 0) ehrlich beantwortet, die schwächste Stelle verbessert
- [ ] Hero versteht man in 3 Sekunden: Wer, was, für wen, nächster Schritt
- [ ] Ebenen sauber, Text hinter Ebenen lesbar, Parallax dezent
- [ ] Alle Bilder konsistent und entsprechen der Realität
- [ ] Mobile auf allen Breakpoints getestet (Screenshots vorhanden)
- [ ] `prefers-reduced-motion` funktioniert, alles ohne JavaScript lesbar
- [ ] Lighthouse Performance, Accessibility, SEO ≥ 90
- [ ] Keine Geheimnisse im Repo (`git grep -i "api_key\|secret"`), `.env` nicht getrackt
- [ ] Impressum, Datenschutz, Cookie-Einwilligung (DSGVO), Schriften lokal

---

## 10. Werbung und Kurzvideos

Dieselben Prinzipien gelten außerhalb der Website:
- **Ebenen-Assets wiederverwenden:** Die Website-Ebenen ergeben mit leichtem Parallax-Kamera-Schwenk
  sofort kurze Videoclips (2,5D-Effekt) für Reels, Shorts und Ads.
- **Hook in der ersten Sekunde:** Bewegung, Kontrast oder eine Frage. Vorher/Nachher ist der stärkste Hook.
- **Produktvarianten:** Farbvarianten und Winkel aus konsistenter Bild-KI für Anzeigen-Tests (A/B).
- **Hochformat 9:16** zuerst, Untertitel immer (die meisten schauen ohne Ton).
- Auch hier: echte Ergebnisse, echte Menschen, kein Slop.

---

## 11. Anwendung für HD Sanierungstechnik (und ähnliche Handwerks-/Sanierungsbetriebe)

Die Prinzipien passen besonders gut, weil Sanierung von **sichtbarer Veränderung** lebt:

- **Vorher/Nachher als Ebenen:** Ein Raum als Ebenen-Szene. Beim Scrollen wird der Schaden
  (Schimmel, Wasserflecken, Brandspuren) Schicht für Schicht „wegsaniert“, bis der fertige Raum steht.
  Nur mit echten Vorher- und Nachher-Fotos desselben Projekts.
- **Hero mit Tiefe:** Das sanierte Haus im Mittelgrund, Headline dahinter („Wir holen Ihr Zuhause
  zurück“), Team/Fahrzeug im Vordergrund. Beim Scrollen geht es von „Abend, Lichter aus“ zu
  „Lichter an“: Das Zuhause ist wieder bewohnbar.
- **Schnitt durch die Wand:** Ebenen zeigen den Aufbau (Putz, Mauerwerk, Dämmung, Abdichtung) und
  erklären so die Leistung verständlich. Baut Kompetenz und Vertrauen auf.
- **Ablauf als Sticky-Szene:** Anruf, Begutachtung, Trocknung/Sanierung, Übergabe. Nimmt die Angst
  vor dem Unbekannten.
- **Vertrauen vor Effekt:** Echte Teamfotos, Zertifikate, Versicherungspartner, echte Bewertungen,
  Einsatzgebiet. Bei Notfällen (Wasserschaden) zählen Telefonnummer und schnelle Reaktion mehr als
  jede Animation: Notfall-Button immer sichtbar.
- **Psychologie der Zielgruppe:** Betroffene sind oft gestresst und verunsichert. Die Seite soll Ruhe,
  Kontrolle und Kompetenz ausstrahlen: ruhige Animationen, klare Sprache, keine Fachchinesisch-Wand.
