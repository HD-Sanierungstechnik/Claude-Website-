# Hover- und Mikrointeraktionen

Typ: Technik · Quellen: [Q1], [Q2], [Q5], [eigen] · Bewertung: **Empfohlen**

Kleine Dinge machen den Unterschied zwischen „ok“ und „wow“ [Q1].

- Beim Überfahren eines Produkts oder einer Karte passiert etwas Kleines: leichtes Anheben, eine
  Ebene bewegt sich, ein Detail erscheint [Q1].
- Buttons reagieren spürbar (Farbe, Skalierung 1.02 bis 1.05, Schatten) [eigen].
- Cursor-abhängige Bewegung (Ebenen oder Elemente folgen der Maus um wenige Pixel) [Q1][Q2].
  Nur Desktop, nur im Hero oder an einer Schlüsselstelle.
- Glanzlicht („Shine“) über Bildern oder Karten beim Überfahren/Einblenden [Q2]. Sparsam.
- Dauer 150 bis 300 ms, Easing `ease-out` oder sanfte Cubic-Bezier-Kurve [eigen].
- Touch-Geräte haben kein Hover: jede Hover-Info muss auch ohne Hover erreichbar sein.
- Sichtbarer Fokus-Zustand für Tastatur (gleich hochwertig gestaltet wie Hover).
- **Bei Interaktion Kontrast erhöhen**, nie verringern [Q5.12]: Wer hovert oder fokussiert, will
  klicken; der Button wird klarer, nicht durchsichtiger.
- Hover-Effekte nur in `@media (hover: hover)`; auf Touch die Grundversion gut bedienbar halten [Q5.12].
- Kein blaues Tap-Rechteck auf runden Buttons (`-webkit-tap-highlight-color: transparent`, mit eigenem Fokus-Stil) [Q5.12].
- Transparente Rahmen an Flächen und Buttons, damit sie im Hochkontrast-Modus (Forced Colors) sichtbar bleiben [Q5.12].
- **Lightbox mit der Popover-API** [Q5.11]: Bild in `<button>`, Großansicht als `popover`. Gratis: liegt
  über allem (Top Layer), schließt mit Escape oder Klick daneben, Fokus kehrt zurück. Animieren mit
  `transition` (inkl. `display`/`overlay` mit `allow-discrete`) und `@starting-style`; Transitions statt
  Keyframes, weil unterbrechbar. Skalierung nur ohne `prefers-reduced-motion`, Überblenden immer ok.
  `<dialog>` nur für blockierende Entscheidungen (z. B. Löschen).
- **Durchdachte Details** [Q5.8]: Text-Cursor, der am Bildschirmrand auf die andere Seite springt statt
  abgeschnitten zu werden; Galerie, die einmal kurz von selbst anläuft, um zu zeigen, dass sie
  bedienbar ist; Laufband, das die Richtung mit der Scrollrichtung wechselt; Hover-Fläche mit
  Mischmodus statt hartem Farbwechsel; Akkordeon rein in CSS ohne feste Höhe.
- **View Transitions** [Q5.11]: Filter- und Seitenwechsel morphen statt springen; Progressive Enhancement.
