# Designsystem: Tokens, Farbe, Typografie, Abstände

Typ: Technik · Quellen: [Q1], [Q2], [Q5], [eigen] · Bewertung: **Empfohlen** (Pflicht)

## Tokens zuerst

Bevor Abschnitte gebaut werden, werden die Tokens festgelegt: Farben, Schriftpaar, Schriftgrößen-
skala, Abstandsskala, Radius, Schatten, Bewegungstempo (Dauer, Easing). Alle Komponenten nutzen nur
Tokens. So lässt sich später „einheitlicher“, „ruhiger“ oder „andere Farbe“ an einer Stelle ändern.

## Einheitlichkeit [Q2]

In [Q2] entstand ein sichtbarer Bruch zwischen einem übernommenen Hero und den übrigen Abschnitten.
Lösung war ein eigener **Designsystem-Durchgang**: Typografie und Hintergrund eines gelungenen
Abschnitts als Maßstab für alle anderen. Lehre: Nach jedem größeren Umbau die ganze Seite auf
Einheitlichkeit prüfen; der gelungenste Abschnitt setzt den Standard.

## Farbe

- Farbwelt aus eigenem Bildmaterial ableiten [Q2]: z. B. Blau, Lila und Lichter aus einem Foto,
  Orange vom Produkt. Konkrete Anweisung, **was** übernommen wird und was nicht.
- **Eine Akzentfarbe für Handlungen** (CTA, Bedienelemente) und diese konsequent beibehalten [Q2].
- Dunkle Hintergründe mit gezielten Lichtern wirken edel, wenn der Kontrast für Text stimmt.
- Kontrast nach WCAG AA (4.5:1 für Text), auch bei Text über Bildern.
- Scrollbalken an die Markenfarben anpassen (`scrollbar-color`), sonst wirkt die Seite unfertig [Q5.12].
- Hell/Dunkel über `light-dark()` und `color-scheme` [Q5.12].

## Wenige Zutaten [Q5.6]

1 bis 2 **bewährte** Schriften (keine Trend-Schriften), 2 bis 3 Volltonfarben plus Schwarz/Weiß,
2 bis 4 klar getrennte Hierarchiestufen, Bildmaterial in **einem** Stil. Award-Seiten gewinnen
mit Helvetica: Nicht die Schrift macht die Seite, sondern ihr Einsatz.
**Art Direction heißt: das Richtige wählen, nicht das Trendige** [Q5.6]. Beispiel: Ein Kunde mit
gelber Markenfarbe bekommt kein trendiges Cyan.

## Typografie [Q1][Q5][eigen]

- „Content is King, Contrast is Queen“ [Q5.2]: Kontrast in Größe, Gewicht, Textur und Dichte
  (viel Weißraum neben dichten Textblöcken) erzeugt Spannung und Lesereihenfolge (primär, sekundär, tertiär).
- **Deutliche Sprünge** zwischen den Stufen [Q5.6]: eine Überschrift ist nicht „etwas größer“ als der
  Text, sondern deutlich. Großer Titel + kleiner Begleittext erzeugt Tiefe wie Vorder- und Hintergrund.
- **Titel 1 bis 5 Wörter** [Q5.6]: je weniger Wörter, desto größer darf die Schrift sein.
- 80 bis 90 % funktionale, gut lesbare Typo; ausdrucksstarke, schwer lesbare Typo nur für kurze
  Plakat-Momente [Q5.2].
- Raster nutzen, aber nicht zeigen: „Grids are like underwear“ (Vignelli, zitiert in [Q5.2]).

- Maximal zwei Schriftfamilien (Display + Fließtext).
- Große, selbstbewusste Headlines (Desktop oft 56 bis 120 px, mit `clamp()` responsiv).
- Fließtext 16 bis 20 px, Zeilenlänge 50 bis 75 Zeichen, Zeilenhöhe 1.5 bis 1.7.
- Schriften lokal hosten (DSGVO), keine direkten Google-Fonts-Aufrufe.

## Abstände [eigen]

- Feste Skala (z. B. 4/8/12/16/24/32/48/64/96/128 px).
- Großzügiger Weißraum wirkt teuer, Enge wirkt billig.
- Eine klare Hierarchie pro Abschnitt: eine Hauptaussage, ein Call-to-Action.
