# Interaktiver Hero und 3D

Typ: Technik · Quellen: [Q2], [Q3], [eigen] · Bewertung: **Mit Bedingungen**

In [Q2] wird der Hero zu einem Produkt-Konfigurator: Auto öffnen/schließen, Farbe wechseln, Felgen
tauschen, Ansichten „Röntgen / Motorhaube offen / Außen“, Klick auf Bauteile mit Infos.

## Wann sinnvoll

- Das **Produkt selbst** ist der Grund des Besuchs (Fahrzeug, Möbel, Maschine, Gerät) und
  Ausprobieren baut Kaufwunsch auf (Spieltrieb, Besitzgefühl).
- Es gibt echte Varianten (Farben, Ausstattungen), die der Kunde wählen kann.
- Budget und Zeit für Tests auf Mobilgeräten sind da.

## Wann nicht

- Dienstleister (z. B. Sanierung, Handwerk): Hier zählen Vertrauen, Ergebnis und Erreichbarkeit.
  Ein Vorher/Nachher-Vergleich oder eine „Schnitt durch die Wand“-Szene leistet mehr als ein 3D-Modell.
- Wenn die Interaktion den eigentlichen Call-to-Action verdrängt.

## Umsetzungswege (vom leichtesten zum schwersten)

| Weg | Aufwand | Qualität | Hinweis |
|---|---|---|---|
| Bildsequenz / Video, per Scroll gesteuert | mittel | sehr hoch (echte Fotos/Renderings) | Oft die beste Wahl, siehe [scroll-video-und-bildsequenz.md](scroll-video-und-bildsequenz.md) |
| Kleine Produkt-Interaktion (z. B. Kaffee selbst „ziehen“) [Q3] | gering bis mittel | hoch, wenn passend | Ein Element zum Anfassen statt ganzer Konfigurator |
| 2,5D aus Ebenen | gering | hoch | siehe [ebenen-und-parallax.md](ebenen-und-parallax.md) |
| Echtes 3D (Three.js / React Three Fiber, glTF/GLB) | hoch | abhängig vom Modell | Modell komprimieren (Draco/Meshopt), Ladezustand, Fallback-Bild |
| 3D-Modell per KI aus einem Foto (z. B. Meshy) [Q2] | gering | **noch nicht premium** | In [Q2] selbst „nicht glänzend genug“, Download teils kostenpflichtig, Lizenz prüfen |

## Erkenntnis aus [Q2]: „Erst Funktion, dann Design“

Eine fremde, technisch starke Animation wurde zuerst funktional an das eigene Produkt angepasst
und erst danach in einem eigenen Durchgang optisch an den Rest der Seite angeglichen. Danach war ein
„großer Bruch“ zwischen Hero und restlicher Seite sichtbar, der mit einem Designsystem-Durchgang
behoben wurde. Bewertung: **Empfohlen** als Vorgehen, aber den Bruch von Anfang an einplanen
(Tokens zuerst festlegen, dann Fremdcode darauf umbauen).

## Pflicht

- Fallback ohne WebGL/JavaScript (Standbild + Text).
- Mobil testen: Touch-Gesten, Performance, Akku; ggf. vereinfachte Version.
- Ladezeit: Hero-Inhalt (Headline, CTA) erscheint sofort, das 3D lädt nach.
