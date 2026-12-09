# Designsystem: Tokens, Farbe, Typografie, Abstände

Typ: Technik · Quellen: [Q1], [Q2], [eigen] · Bewertung: **Empfohlen** (Pflicht)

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

## Typografie [Q1][eigen]

- Maximal zwei Schriftfamilien (Display + Fließtext).
- Große, selbstbewusste Headlines (Desktop oft 56 bis 120 px, mit `clamp()` responsiv).
- Fließtext 16 bis 20 px, Zeilenlänge 50 bis 75 Zeichen, Zeilenhöhe 1.5 bis 1.7.
- Schriften lokal hosten (DSGVO), keine direkten Google-Fonts-Aufrufe.

## Abstände [eigen]

- Feste Skala (z. B. 4/8/12/16/24/32/48/64/96/128 px).
- Großzügiger Weißraum wirkt teuer, Enge wirkt billig.
- Eine klare Hierarchie pro Abschnitt: eine Hauptaussage, ein Call-to-Action.
