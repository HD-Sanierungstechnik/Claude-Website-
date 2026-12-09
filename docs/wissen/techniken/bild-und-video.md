# Bild- und Videointegration

Typ: Technik · Quellen: [Q1], [Q2], [Q3], [eigen]

## Konsistenz [Q1] · **Empfohlen** (Pflicht)

- Ein Produkt oder eine Person sieht auf jedem Bild gleich aus: Form, Farbe, Details, Beschriftung, Gesicht.
- Aus wenigen echten Referenzfotos (auch Handyfotos aus mehreren Winkeln) lassen sich mit aktueller
  Bild-KI studioähnliche Aufnahmen, neue Winkel, Farbvarianten und Lichtstimmungen erzeugen.
- Einheitlicher Look: gleiche Lichtrichtung, Farbtemperatur, Stil.
- Jedes KI-Bild mit dem Original vergleichen. Weicht ein Detail ab (Logo, Text, Proportionen, Gesicht): verwerfen.

## Bild-Storyboard [Q2] · **Empfohlen**

Statt einer Galerie eine Abfolge von Bildern, die eine Geschichte erzählt (in [Q2]: „herumgehen,
dann einsteigen“, Innenraum-Details). Jedes Bild bekommt:
- eine eigene, dezente Bewegung beim Erscheinen,
- einen kurzen, spezifischen Text in der Sprache der Zielgruppe (vorher recherchieren),
- ggf. kurze Stichpunkte, was zu sehen ist.

Tipp aus [Q2]: Eine Bildliste mit Beschreibung je Aufnahme mitgeben, damit Texte und Reihenfolge
stimmen.

## Bildquellen (Rangfolge) [eigen][Q2]

1. Echte Fotos/Videos des Kunden (ggf. professionell nachgearbeitet).
2. Echte Fotos, mit Bild-KI verbessert (Licht, Winkel, Freistellung, Upscale), siehe
   [bild-ki-workflow.md](../workflows/bild-ki-workflow.md).
3. Lizenzfreie Stockfotos als Notlösung, siehe [vertrauen-recht-ethik.md](../prinzipien/vertrauen-recht-ethik.md).

## Video-KI [Q3] · **Mit Bedingungen**

- Bild-zu-Video aus einem freigegebenen Startbild ergibt konsistente kurze Clips (z. B. für Scroll-Filme).
- Stufenweise freigeben: Startbild → Video → weitere Bilder. Kosten je Generierung vorher nennen.
- Für echte Kunden: Video-KI für Atmosphäre und Visualisierung, nicht als Nachweis echter Arbeit.

## Technische Regeln [eigen]

- Formate AVIF/WebP, mehrere Größen per `srcset`/`sizes`, feste Seitenverhältnisse (kein Layout-Sprung).
- Hero-Bild priorisiert laden (`fetchpriority="high"`), Rest `loading="lazy"`.
- Dateien vor Go-live komprimieren [Q2].
- Video: stumm, `playsinline`, Posterbild, WebM + MP4, kurze Schleifen, nicht automatisch auf
  langsamen Verbindungen. Untertitel bei Sprache.
