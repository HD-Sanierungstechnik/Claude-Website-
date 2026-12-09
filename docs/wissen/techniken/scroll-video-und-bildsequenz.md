# Scroll-Storytelling mit Video und Bildsequenz

Typ: Technik · Quellen: [Q3], [eigen], Fachartikel (siehe unten) · Bewertung: **Empfohlen** für den Hero, wenn das Motiv eine Verwandlung hat

**Idee [Q3]:** Ein kurzer Film läuft nicht von selbst, sondern **im Takt des Scrollens**. Die Seite
„erzählt eine Geschichte“, während man scrollt. Beispiele aus [Q3]: Espresso fließt beim Scrollen
in die Tasse; ein Tropfen fällt und verwandelt sich in einen Parfümflakon; Flug durch ein Lichtfeld;
die Naht einer Jeans wird beim Scrollen „selbst genäht“.

## Wann sinnvoll

- Das Produkt oder die Leistung hat eine **sichtbare Verwandlung** oder Bewegung (Einschenken,
  Entstehen, Zusammensetzen, Vorher → Nachher). Der Besucher steuert sie selbst: Spieltrieb,
  Kontrolle, Belohnung.
- Als **eine** Schlüsselszene (meist Hero). Nicht mehrere Scroll-Filme auf einer Seite.

## Wann nicht

- Wenn das Konzept nur „schöne Bewegung“ ohne Bezug zum Angebot ist.
- Wenn Erreichbarkeit wichtiger ist als Erlebnis (Notdienst): Dann muss CTA/Telefon trotzdem sofort sichtbar sein.

## Konzept: Szenen-Ideen aus dem Produkt ableiten [Q3]

Für jedes Projekt 2 bis 3 Szenen-Ideen vorschlagen, die direkt aus dem Produkt kommen, mit einer
Empfehlung. Prüffrage: Versteht man ohne Text, was das Unternehmen tut?

## Herstellung [Q3][eigen]

1. **Startbild** erzeugen oder fotografieren und **freigeben lassen**, bevor Video entsteht (spart Kosten) [Q3].
2. Kurzes Video daraus: echte Aufnahme (bevorzugt) oder Bild-zu-Video-KI [Q3].
   Kamera ruhig, eine klare Bewegung, 4 bis 8 Sekunden, Anfang und Ende als Standbild nutzbar.
3. Vor jeder Neu-Generierung Kosten nennen und Freigabe holen [Q3].
4. Ende des Films so gestalten, dass der nächste Abschnitt optisch anschließt.

## Technische Umsetzung

Zwei Wege:

| Weg | Vorteile | Nachteile |
|---|---|---|
| `<video>` mit `currentTime` an Scrollfortschritt gekoppelt | Eine Datei, einfach | Ruckelt oft, besonders mobil; Kompression sichtbar; Video sollte mit sehr kurzen Keyframe-Abständen kodiert sein |
| **Bildsequenz auf `<canvas>`** (Frames als WebP) | Flüssig, scharf, kein Autoplay-Problem | Viele Dateien, Vorladelogik nötig |

Empfehlung [eigen]: **Bildsequenz auf Canvas** für Premium-Qualität. Praxisbeispiel (Codrops,
OPTIKKA, Okt. 2025): Frames mit FFmpeg bei 30 fps extrahiert, als WebP (Qualität 80), eigene Sätze für
Desktop und Mobil (dort weniger Frames), erste 10 Frames vorladen, Rest im Hintergrund, beim Scrollen
einige Frames voraus/zurück vorladen, Zeichnen per `requestAnimationFrame` mit Cover-Skalierung und
`devicePixelRatio`.

Richtwerte für unsere Projekte [eigen]: lieber 120 bis 240 Frames als über 1.000; Gesamtgröße
Mobil möglichst < 3 bis 5 MB; Steuerung über GSAP ScrollTrigger (`scrub`) oder CSS-Scroll-Timeline.

## Pflicht

- Erstes Frame als normales Bild sofort sichtbar (LCP), Headline und CTA ohne Warten lesbar.
- `prefers-reduced-motion`: Standbild statt Sequenz.
- Texte, die während der Szene erscheinen, auf allen Breakpoints prüfen: In [Q3] war ein Textblock
  im Hero abgeschnitten und fiel erst beim Durchscrollen im Browser auf.
- KI-Video nie als echte Aufnahme des Kunden ausgeben (siehe [vertrauen-recht-ethik](../prinzipien/vertrauen-recht-ethik.md)).

Quelle Technik: [Codrops: Smooth Scroll-Synchronized Animation (16.10.2025)](https://tympanus.net/codrops/2025/10/16/creating-smooth-scroll-synchronized-animation-for-optikka-from-html5-video-to-frame-sequences/)
