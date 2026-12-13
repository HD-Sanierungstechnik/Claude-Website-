# Q5: YouTube-Recherche Dezember 2026 (Recherchebericht)

Art: Eigenständige Recherche, 12 Videos · Transkripte: automatische bzw. manuelle YouTube-Untertitel,
geholt am 10.12.2026 · Eingearbeitet: 10.12.2026

Drei Transkripte sind auf die ersten ~6.000 Wörter gekürzt (Q5.10, Q5.11, Q5.12). Deren zweite
Hälfte ist nicht ausgewertet.

## Auswahl: warum diese Videos

Ausgewählt wurde nach **Fachautorität und Praxisnähe**, nicht nach Aufrufen: Browser-Entwickler
(Chrome-Team), anerkannte CSS-Lehrer, Award-Gewinner, ein Ex-Lead-Designer einer Großagentur, dazu
bewusst eine **Gegenposition** (Award-Design vs. Conversion).

| Nr. | Video | Kanal / Person | Datum | Thema |
|---|---|---|---|---|
| Q5.1 | [The ultimate guide to web performance](https://www.youtube.com/watch?v=0fONene3OIA) | Beyond Fireship | 05/2023 | Core Web Vitals |
| Q5.2 | [How Typography Elevates Design](https://www.youtube.com/watch?v=ITcFFuKO2pU) | The Futur (Chris Do) | 08/2023 | Typografie |
| Q5.3 | [Awwward Winning Designs vs Practical Websites](https://www.youtube.com/watch?v=lxVVWKfLZz0) | Lytbox | 07/2025 | Gegenposition: Conversion |
| Q5.4 | [My Top 5 Techniques for Web Animation](https://www.youtube.com/watch?v=9eHEOAn2FOA) | Olivier Larose | 06/2024 | Animationstechniken |
| Q5.5 | [The fundamentals of animation in Web Design](https://www.youtube.com/watch?v=mOVm5L4Fub4) | BONT | 07/2023 | Motion-Grundlagen |
| Q5.6 | [5 keys to design Awwward winning websites](https://www.youtube.com/watch?v=9TUzpQujYHA) | BONT (Ex-MediaMonks) | 02/2026 | Award-Design |
| Q5.7 | [Handy CSS layout patterns](https://www.youtube.com/watch?v=R1kiLX-Z-Io) | Kevin Powell | 04/2026 | CSS-Layout |
| Q5.8 | [Breaking down my Awwwards winning project](https://www.youtube.com/watch?v=Mc2QP_mJQ2Y) | Ilja van Eck | 09/2026 | Award-Projekt-Analyse |
| Q5.9 | [A practical guide to responsive web design](https://www.youtube.com/watch?v=x4u1yp3Msao) | Kevin Powell | 01/2024 | Responsive |
| Q5.10 | [Scroll-Driven Animations with CSS](https://www.youtube.com/watch?v=9Q9lsFycfis) | Bramus Van Damme (Chrome), JSHeroes | 07/2025 | CSS Scroll-Animationen |
| Q5.11 | [Modern CSS for sites](https://www.youtube.com/watch?v=oXSFwix7eR8) | Adam Argyle, Chrome for Developers | 11/2024 | Container Queries, Popover, View Transitions |
| Q5.12 | [Level Up your Scroll UX](https://www.youtube.com/watch?v=vPb7d28RFNE) | Adam Argyle, CSS Day | 03/2026 | Scroller-UX |

## Die wichtigsten Erkenntnisse

1. **Wenige Zutaten, perfekt eingesetzt** [Q5.6][Q5.2]: 1 bis 2 bewährte Schriften, 2 bis 3 Farben,
   2 bis 4 klar getrennte Hierarchiestufen, Bildmaterial in **einem** Stil. Nicht die Schrift macht
   die Seite gut, sondern ihr Einsatz. „Content is King, Contrast is Queen.“
2. **Komposition schlägt Effekt** [Q5.6]: ganze Fläche nutzen statt schmaler Mittelspalte, Kanten des
   Rasters wiederholen, Anteile von Bild/Text/Farbe je Abschnitt bewusst variieren. Titel 1 bis 5 Wörter.
3. **Animation braucht Bedeutung, Physik, Choreografie** [Q5.5]: Bewegung passt zum Charakter der
   Marke; eine Richtung pro Bewegung; große Elemente langsamer; das Wichtigste animiert zuletzt;
   Navigation und Kleinkram bleiben ruhig.
4. **Fünf Techniken tragen 80 % der Award-Animationen** [Q5.4]: Scroll-Fortschritt, Viewport-Eintritt,
   `position: sticky`, Easing, Text-Splitting. Easing entscheidet über „Amateur oder Profi“.
5. **CSS kann heute vieles ohne JavaScript** [Q5.10][Q5.11][Q5.7]: Scroll-Driven Animations laufen
   ruckelfrei auf dem Compositor; Container Queries machen Komponenten selbst anpassungsfähig;
   Popover-API liefert Lightbox mit Tastatur- und Fokusverhalten gratis; Scroll-Snap für Karussells.
6. **Mit dem Browser arbeiten, nicht gegen ihn** [Q5.9][Q5.12]: keine festen Höhen, `max-width` statt
   `width`, Breakpoints nach Inhalt; Scrollbalken nicht kaputt machen, sondern veredeln.
7. **Kunst vs. Conversion** [Q5.3]: Viele Award-Seiten sind langsam, schwer bedienbar, unklar im Zweck.
   Ziel für Kunden ist die **Mitte**: hochwertiges Design mit klarer Botschaft, klarem nächsten Schritt
   und Effekten nur mit Zweck.
8. **Wiederverwendbare Bausteine, maßgeschneidertes Ergebnis** [Q5.8]: Ein Award-Projekt nutzte
   24 vorgefertigte Bausteine, angepasst an ein eigenes Design. Inhalte per API synchronisiert,
   damit der Kunde nichts pflegen muss.

## Unterschiedliche Ansätze im Vergleich (und unsere Entscheidung)

| Frage | Ansatz A | Ansatz B | Entscheidung |
|---|---|---|---|
| Smooth Scroll (Lenis) | Studio-Standard, damit Scroll-Animationen am Mausrad nicht ruckeln [Q5.4] | Root-Scroller nicht anfassen, Nutzer „greifen den Daumen“, Kontrolle nicht nehmen [Q5.12] | **Mit Bedingungen**: nur wenn eine Scroll-Szene sonst sichtbar ruckelt; nie bei `prefers-reduced-motion`; Tastatur, Anker und Scrollbalken müssen normal funktionieren. Standard ist natives Scrollen |
| Scroll-Animation: CSS oder GSAP | CSS Scroll-Driven: kein JS, läuft auf dem Compositor [Q5.10] | GSAP ScrollTrigger / Framer Motion: volle Kontrolle, Choreografie [Q5.4] | **CSS zuerst** für Einblendungen, Fortschritt, Parallax (transform/opacity). **GSAP** für komplexe, getaktete Szenen und Bildsequenzen |
| Award-Niveau oder praktisch | Effektreiche Kunst [Q5.6][Q5.8] | Schnell, klar, konvertiert [Q5.3] | **Mitte**: Award-Handwerk (Typo, Komposition, Details), aber Ziel, Ladezeit, Barrierefreiheit vorrangig |
| Fertige Bausteine nutzen | Spart Zeit, Ergebnis bleibt eigen [Q5.8] | Führt zu Einheitslook (eigene Regel, Q2) | **Technik ja, Optik nein**: Verhalten wiederverwenden, Gestaltung je Projekt |

## Prüfung wichtiger Aussagen

- **„First Input Delay“** [Q5.1] ist veraltet: Seit März 2024 ist **INP** (Interaction to Next
  Paint, gut < 200 ms) der offizielle Core-Web-Vital. Die übrigen Werte (LCP < 2,5 s, CLS < 0,1) stimmen.
- **Browser-Support Scroll-Driven Animations**: Im Talk (07/2025) nur Chrome stabil [Q5.10]. Laut
  WebKit-Blog unterstützt Safari 26 sie inzwischen, laut InfoQ (12/2026) auch Firefox 159. Vor
  Einsatz auf caniuse.com prüfen; weiterhin als Progressive Enhancement bauen.
- **Easing-Wert** aus [Q5.5] ist im automatischen Transkript verstümmelt („0.90 0.11“); gemeint ist
  vermutlich `cubic-bezier(0.9, 0, 0.1, 1)`. Das ist eine sehr starke Kurve und nur ein Beispiel,
  kein Standard.
- **Q5.8** ist zugleich Werbung für eine kostenpflichtige Bausteinbibliothek des Sprechers. Übernommen
  sind nur die Techniken, nicht die Produktempfehlung.

## Weggelassen

Kurs-, Programm- und PDF-Werbung (Q5.5, Q5.6, Q5.7, Q5.9), Bibliotheks-Abos (Q5.8),
Entwicklungsumgebungs-Anleitung (Q5.11).

## Eingearbeitet in

[motion-grundlagen](../techniken/motion-grundlagen.md) · [scroll-animationen](../techniken/scroll-animationen.md) ·
[designsystem-farbe-typografie](../techniken/designsystem-farbe-typografie.md) · [layout-und-komposition](../techniken/layout-und-komposition.md) ·
[mikrointeraktionen](../techniken/mikrointeraktionen.md) · [responsive-und-performance](../techniken/responsive-und-performance.md) ·
[premium-wert](../prinzipien/premium-wert.md) · [art-direction-gegen-ki-look](../prinzipien/art-direction-gegen-ki-look.md)
