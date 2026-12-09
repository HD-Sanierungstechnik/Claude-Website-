# Scroll-getriebene Animationen und Übergänge

Typ: Technik · Quellen: [Q1], [Q2], [eigen] · Bewertung: **Empfohlen**, dezent dosiert

**Ziel:** Die Seite erzählt beim Scrollen eine Geschichte. Ruhig und sauber, sie darf sich nicht
„mit KI zusammengeklickt“ anfühlen [Q1]. Bewegung ist eines der fünf Premium-Merkmale [Q2].

## Bausteine

| Baustein | Wirkung | Wann sinnvoll | Quelle |
|---|---|---|---|
| Zoom in die Szene | Kamera fährt in ein Ebenen-Bild, Ebenen bewegen sich verschieden, Farben ändern sich | Hero, Einstieg in ein Thema | [Q1] |
| Text-Einblendung | Fade + 16 bis 32 px Bewegung, zeilenweise gestaffelt | Überschriften, Kernaussagen | [Q1] |
| Bild-Einblendung mit Eigenbewegung | Bilder erscheinen und bewegen sich leicht weiter (z. B. langsamer Zoom, Glanzlicht) | Bild-Storyboard, Galerie | [Q2] |
| Szenenwechsel | Abschnitte mit eigener Farbwelt, weicher Übergang von Hintergrund- und Textfarbe | Kapitel einer Geschichte | [Q1] |
| Sticky-Szene | Abschnitt bleibt stehen, Inhalt wechselt darin | Ablauf in Schritten, Produktdetails | [eigen] |
| Scroll-Film | Video/Bildsequenz läuft im Takt des Scrollens | Hero mit Verwandlung, siehe [scroll-video-und-bildsequenz.md](scroll-video-und-bildsequenz.md) | [Q3] |
| Atmosphäre als Übergang | Wolken/Nebel/Dampf ziehen durch und werden zum nächsten Hintergrund | Übergang aus dem Hero, siehe [masken-und-texteffekte.md](masken-und-texteffekte.md) | [Q4] |
| Text-Reveal Wort für Wort | Satz färbt sich beim Scrollen von grau zu dunkel | Kernaussagen | [Q4] |
| Hintergrund, der „erscheint“ | Farbflächen/Lichter blenden beim Scrollen subtil ein | Atmosphäre, Markenfarbe | [Q2] |

Regel aus [Q2]: „Sehr subtil … nicht zu hardcore.“ Lieber ein Effekt weniger.

## Technik (Reihenfolge der Bevorzugung)

1. **CSS Scroll-driven Animations** (`animation-timeline: scroll()` / `view()`), wo unterstützt, mit
   Fallback. Browser-Support vor Einsatz prüfen.
2. **IntersectionObserver** für einfache Einblendungen.
3. **GSAP + ScrollTrigger** (optional Lenis für weiches Scrollen) für komplexe, getaktete Szenen.

## Pflicht bei jeder Animation

- Nur `transform` und `opacity` animieren.
- `prefers-reduced-motion: reduce` respektieren: Parallax und Zoom aus, Inhalte sofort sichtbar.
- Inhalte nie nur durch Animation erreichbar; ohne JavaScript ist alles lesbar.
- Ziel 60 fps auf einem Mittelklasse-Handy.
- Jede Animation hat einen Zweck (lenkt Blick, erklärt, belohnt). Ohne Zweck: weg.
