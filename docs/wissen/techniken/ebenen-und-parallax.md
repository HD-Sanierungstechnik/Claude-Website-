# Ebenen (Layering) und Parallax

Typ: Technik · Quellen: [Q1] · Bewertung: **Empfohlen** für Hero und Schlüsselszenen

**Warum:** Tiefe lässt eine Seite hochwertig wirken. Ein flaches Foto ohne Bewegung wirkt flach; ein
in Ebenen zerlegtes Bild, dessen Ebenen sich unterschiedlich bewegen, wirkt wie eine Bühne [Q1].

**Wann:** Wenn es ein starkes Schlüsselbild gibt (Haus, Produkt, Person, Landschaft) und die Seite
ein Gefühl transportieren soll. **Wann nicht:** Bei reinen Info-Seiten, schwachem Bildmaterial oder
wenn das Motiv beim Freistellen leidet.

## Aufbau (von hinten nach vorne)

1. Hintergrund (Himmel, Landschaft, Raum)
2. Mittelgrund (Berge, Gebäude, Wände)
3. Text-Ebene (Headline liegt *zwischen* den Ebenen)
4. Motiv (Person, Produkt, Haus)
5. Vordergrund (Steine, Gras, Werkzeug, Partikel)

## Regeln

- Jede Ebene ist ein transparentes PNG (bzw. WebP/AVIF mit Alpha) im **gleichen Format und
  Ausschnitt**, damit die Ebenen pixelgenau übereinander liegen [Q1].
- Unterschiedliche Geschwindigkeit beim Scrollen: hinten langsam, vorne schneller. Richtwerte
  [eigen]: Hintergrund 0.1 bis 0.2, Mittelgrund 0.3 bis 0.5, Vordergrund 0.8 bis 1.2.
- Dezent: Verschiebungen von wenigen Prozent der Höhe. Zu starkes Parallax wirkt billig und kann Übelkeit auslösen.
- Ebenen getrennt einfärbbar halten (z. B. Hintergrund „goldene Stunde“, Lichter im Haus an), ohne
  dass sich Motiv oder Text ändern [Q1]. Ermöglicht Varianten ohne Neuproduktion.
- Ebenen-Assets einmal erzeugen und wiederverwenden (Website, Ads, Social, Video).
- Auf Mobil weniger Ebenen und weniger Bewegung.

## Text hinter Ebenen [Q1]

Eine Headline, die *hinter* dem Motiv liegt, ist einer der stärksten Premium-Effekte.
Umsetzung: Text-Element im DOM zwischen Mittelgrund und Motiv, `z-index` passend, Motiv als
freigestelltes PNG darüber.

- Text muss lesbar bleiben: Das Motiv verdeckt höchstens einen kleinen Teil, nie das Schlüsselwort.
- Echter HTML-Text (SEO, Barrierefreiheit, Übersetzung), kein Bild.
- Beim Scrollen kann Text hinter eine Ebene „wegtauchen“ und neuer Text auftauchen.

Herstellung der Ebenen: [bild-ki-workflow.md](../workflows/bild-ki-workflow.md).
