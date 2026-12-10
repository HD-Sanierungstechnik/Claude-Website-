# Motion-Grundlagen: Bedeutung, Physik, Choreografie

Typ: Prinzip + Technik · Quellen: [Q5.4], [Q5.5], [Q5.6], [Q5.8], [eigen] · Bewertung: **Empfohlen** (Pflicht bei jeder Animation)

## 1. Bedeutung [Q5.5]

- **Die Marke als Person denken:** Wie würde sie sich bewegen? Verspielt und federnd, oder ruhig,
  zart, elegant? Das bestimmt Tempo und Easing der ganzen Seite.
- **Das Thema aufgreifen:** In [Q5.5] bekommt eine Filmfirma einen Countdown „3-2-1“ als Ladeanimation,
  ein Kunde mit Oszilloskop-Logo eine Oszilloskop-Welle als Übergang. In [Q5.8] wechseln die Seiten einer
  Musiker-Website wie Platten im Regal.
- **Ideen finden:** echte Bewegungen aus der Branche anschauen (Video-Recherche) und abstrahieren.
- **Visuelle Metaphern:** z. B. eine Linie, die zwei Wörter verbindet („Brücke schlagen“).

## 2. Physik [Q5.5]

- **Eine Richtung pro Bewegung.** Nicht gleichzeitig Hintergrund von oben, Text von unten und Linie
  von links. Alles, was zusammen animiert, bewegt sich in dieselbe Richtung.
- **Masse:** Große Elemente (Bilder) bewegen sich langsamer, kleine (Buttons) schneller.
- **Easing statt linear:** In der Natur beschleunigt und bremst alles. Linear nur für bewusst
  „digitale“ Effekte. Easing bestimmt den Charakter einer Seite und trennt Amateur von Profi [Q5.4].
  Easing und Dauern gehören als Tokens ins Designsystem.

## 3. Choreografie [Q5.5][Q5.6]

- Das Auge folgt Bewegung. Deshalb gilt: **Was ruht, hat die niedrigste Priorität. Was zuletzt
  ankommt, bekommt den Fokus.** Das wichtigste Element (z. B. großes Bild) beendet die Bewegung.
- Staffelung statt Gleichzeitigkeit (z. B. Text ab 0 s, Bild endet bei 1,0 bis 1,3 s).
- **Nicht alles animieren** [Q5.5][Q5.6]: Navigation und kleine Texte bleiben ruhig. Animation
  setzt Hierarchie; wer alles bewegt, zerstört sie.
- **Antizipation** (aus dem Zeichentrick): Beim Hover leicht wachsen, beim Klick kurz einfedern;
  bereitet auf die folgende Bewegung vor.
- Marketing-Seiten dürfen ruhiger und immersiver animieren als Bedienoberflächen (dort knapp und schnell).

## 4. Drei Arten von Animation [Q5.6]

1. **Auftritt:** Wie erscheint die Seite? Ein großes Element beim Laden als Aufhänger.
   Kein künstlicher Lade-Bildschirm, sondern eine echte Eingangsbewegung [Q5.8].
2. **Verhalten beim Scrollen:** Einblendungen, Parallax, Sticky-Szenen, siehe [scroll-animationen](scroll-animationen.md).
3. **Mikrointeraktionen:** Hover, Fokus, Klick, siehe [mikrointeraktionen](mikrointeraktionen.md).

## 5. Die fünf Grundtechniken [Q5.4]

| Technik | Wofür | Umsetzung |
|---|---|---|
| Scroll-Fortschritt (0 bis 1) | Szenen, Parallax, Fortschrittsbalken | CSS `animation-timeline: scroll()`, GSAP ScrollTrigger |
| Viewport-Eintritt | Einblendungen (der Großteil aller Animationen) | CSS `view()`, IntersectionObserver |
| `position: sticky` | Szenen, die stehen bleiben | nativ, robust, überall unterstützt |
| Easing | Charakter | Tokens, `cubic-bezier`, `linear()` für Federkurven |
| Text-Splitting | Zeilen/Wörter/Buchstaben einzeln animieren | GSAP SplitText o. ä.; **Barrierefreiheit**: Originaltext für Screenreader erhalten, bei Größenänderung neu aufteilen |

Hilfsfunktionen: `map` (Wertebereich umrechnen, z. B. Scroll 0..1 → Skalierung 0.8..1) und `lerp`
(weiches Nachziehen, z. B. Cursor-Follower). Shader/WebGL nur für experimentelle Kunst-Seiten.

## 6. Wiederverwendbare Bewegung [Q5.8]

- Ein **globales Parallax-Setup**, gesteuert über `data`-Attribute (Start, Ende, Richtung, je Breakpoint),
  statt für jedes Element eigenen Code.
- Einmal gebaute Effekte (z. B. Zähler-Animation) mehrfach nutzen.
- Ein durchgehendes Detail auf allen Links/Buttons (z. B. gleicher Text-Hover) wirkt wie eine Handschrift.
