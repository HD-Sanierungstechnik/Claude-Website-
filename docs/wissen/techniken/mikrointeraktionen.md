# Hover- und Mikrointeraktionen

Typ: Technik · Quellen: [Q1], [Q2], [eigen] · Bewertung: **Empfohlen**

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
