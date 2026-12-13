# Layout und Komposition

Typ: Technik · Quellen: [Q4], [Q5], [eigen] · Bewertung: **Empfohlen**, je nach Leitidee

Gegenmittel zum Standard-Layout (Hero, drei Karten, Testimonials, CTA). Beobachtet an einer
hochwertigen Immobilien-Seite [Q4].

## Hell-Dunkel-Rhythmus [Q4]

Helle und dunkle Abschnitte wechseln bewusst ab (hell: Geschichte, Vertrauen; dunkel: Leistungen,
Abschluss). Der Wechsel markiert Kapitel und hält die Aufmerksamkeit beim Scrollen.
**Wann:** Lange Seiten mit mehreren Themen. **Achtung:** Übergänge weich gestalten (Szenenwechsel,
siehe [scroll-animationen](scroll-animationen.md)), sonst wirkt es zerrissen.

## Editoriales, asymmetrisches Raster [Q4]

Bilder unterschiedlicher Größe, versetzt, mit viel Weißraum (z. B. kleines Hochformat links, großes
Querformat rechts, Text darunter eingerückt) wie in einem Magazin.
**Warum:** Wirkt kuratiert und teuer statt „Baukasten“. **Wann nicht:** Bei sehr wenig Bildmaterial
oder wenn Informationen schnell vergleichbar sein müssen (Preise, Tabellen).

## Typografische Leistungsliste [Q4] · stark

Leistungen als **riesige Wörter untereinander** (in [Q4]: „Buy / Sell / Rent“), je mit Pfeil und
kurzem Text klein daneben. Beim Überfahren bzw. beim Scrollen zur aktiven Zeile erscheint ein
Bildstreifen **hinter** dem Wort.
**Warum:** Klare Orientierung (wenige große Optionen = einfache Entscheidung), dazu Bewegung und
Bild ohne Kartenraster. **Wann:** 3 bis 5 Hauptleistungen. **Pflicht:** Auf Touch-Geräten wird die
Zeile beim Scrollen aktiv (nicht nur bei Hover); jede Zeile ist ein echter Link.

## Schritte in drei Worten [Q4]

Der Ablauf als drei kurze, menschliche Schritte (in [Q4]: „Mit einem echten Menschen sprechen /
Klarheit bekommen / Weitergehen“). Senkt die Hemmschwelle vor der Kontaktaufnahme.

## Übergroße Wortmarke im Footer [Q4]

Das Logo/der Markenname füllt die Breite des Footers. Beendet die Seite selbstbewusst und bleibt im
Gedächtnis. **Wann:** Kurze, starke Markennamen. Bei langen Namen eher Signet oder Claim.

## Abschluss-CTA mit Bild- oder Videohintergrund [Q4]

Vor dem Footer ein ruhiger, emotionaler Abschnitt mit einem Satz und einem Button (in [Q4]:
„Wir helfen dir, dorthin zu kommen“). Letzte Chance für die Hauptaktion.

## Ganze Fläche, wiederkehrende Kanten, wechselnde Anteile [Q5.6]

- **Ganze Fläche nutzen:** Elemente bis nahe an den Rand statt in einer schmalen Mittelspalte. Das ist
  ein Hauptunterschied zwischen Template und Award-Seite.
- **Kanten wiederholen:** Ein Raster, dessen Kanten sich über die Seite wiederholen, schafft Rhythmus und Zusammenhalt.
- **Anteile modulieren:** Nicht Text-Bild-Text-Bild. Mal 100 % Bild mit wenig Text, mal fast nur Text,
  mal Vollfarbe. Vorhersehbarkeit langweilt und treibt Besucher weg.

## Robuste CSS-Layoutmuster [Q5.7][Q5.9][Q5.11]

- **Intrinsisch statt fest:** keine festen Höhen (`min-height` statt `height`), `max-width` +
  `margin-inline: auto` statt fester Breiten, nichts deklarieren, was der Browser schon richtig macht
  (z. B. kein `width: 100vw` am `body`, erzeugt horizontalen Scroll). Bilder: `max-width: 100%; display: block`.
- **Auto-Grid ohne Media Queries:** `grid-template-columns: repeat(auto-fit, minmax(min(var(--min, 18rem), 100%), 1fr))`.
  Das `min(…, 100%)` verhindert Überlauf auf kleinen Bildschirmen.
- **Container Queries** (`container-type: inline-size` + `@container`): Eine Komponente passt sich dem
  Platz an, in dem sie steht (Seitenleiste vs. Hauptspalte), statt der Bildschirmbreite. So entsteht
  visuelle Hierarchie aus **einer** Komponente (z. B. Karte quadratisch mit Text über Bild, oder hochformatig).
- **Breakpoints nach Inhalt**, nicht nach Geräten; Media Queries nur zum Hinzufügen von Komplexität.
- **Horizontaler Scroller ohne JavaScript:** Grid mit `grid-auto-flow: column`, `overflow-x: auto`,
  `scroll-snap-type: x mandatory`, Kinder `scroll-snap-align`. Snap nie für ganze Seitenabschnitte
  (wirkt wie Scroll-Entführung). Als Veredelung: Karten wachsen zur Mitte per `animation-timeline: view(x)`.
- **Gute Scroller** [Q5.12]: Struktur Container > Viewport (`overflow`) > Inhalt (Padding hier, sonst
  verschwindet es am Ende); `overscroll-behavior-x: contain` (kein versehentliches „Zurück“);
  Hinweise auf mehr Inhalt (Schatten an den Rändern, Ein-/Ausblenden der Karten, Pfeil-Buttons, die
  an den Enden deaktiviert sind); horizontal randlos bis zum Bildschirmrand oder klar begrenzt.
- **Neue Formen** als Progressive Enhancement: `corner-shape` (z. B. `scoop`, `squircle`) mit
  `border-radius` als Fallback [Q5.7].
