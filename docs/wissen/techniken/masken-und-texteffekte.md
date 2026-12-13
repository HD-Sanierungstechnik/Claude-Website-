# Masken und Texteffekte

Typ: Technik · Quellen: [Q4], [eigen]

## Bild in der Schrift (Text als Maske) [Q4] · **Empfohlen** für einen Markenmoment

Die Wortmarke ist mit einem Foto gefüllt (in [Q4]: Gebäude und Himmel scheinen durch die Buchstaben).
Umsetzung [eigen]: `background-clip: text` mit `color: transparent`, oder SVG-`<mask>`/`<clipPath>`
für Animation. Text bleibt echter Text (zugänglich), Fallback: Vollfarbe.
**Wann:** Einmal pro Seite, meist am Übergang aus dem Hero. Nur mit sehr fetter Schrift, sonst ist
das Bild nicht erkennbar.

## Markenform als Bildmaske [Q4] · **Empfohlen**, wenn die Marke eine Form hat

Ein Formelement aus dem Logo (in [Q4]: Pfeil/Chevron im „F›ND“-Logo) wird mehrfach als Rahmen für
Fotos genutzt; die Formen gleiten beim Scrollen herein. Verbindet Bildsprache und Marke.
Umsetzung [eigen]: `clip-path: polygon(...)` oder SVG-Maske; Bewegung über `transform`.

## Szenenwechsel durch Atmosphäre [Q4] · **Empfohlen**

Ein Element der Szene wird zum Übergang: In [Q4] ziehen Wolken über das Bild, die Kamera fährt durch,
und die Wolken werden zum weißen Hintergrund des nächsten Abschnitts. Kein harter Schnitt.
Umsetzung [eigen]: Wolken als eigene, transparente Ebenen (siehe [ebenen-und-parallax](ebenen-und-parallax.md))
oder als Bildsequenz (siehe [scroll-video-und-bildsequenz](scroll-video-und-bildsequenz.md)).
Für andere Branchen: Nebel, Dampf, Staub, Wasser, Licht.

## Text-Reveal beim Scrollen [Q4] · **Empfohlen**

Ein Satz ist zunächst hellgrau und färbt sich beim Scrollen Wort für Wort dunkel. Lenkt das Lesen
und verlangsamt den Besucher an der Kernaussage.
Pflicht: Endzustand lesbar mit vollem Kontrast; bei `prefers-reduced-motion` sofort voll sichtbar.
Das hellgraue Ausgangs-Grau erfüllt keinen Kontrast, deshalb nur kurz und nur für Kernaussagen.

## Geister-/Bewegungsunschärfe bei Text [Q4] · **Mit Bedingungen**

Text wird beim Wechsel kurz doppelt oder verwischt dargestellt (Motion-Blur-Effekt). Kann
dynamisch wirken, schadet aber schnell der Lesbarkeit und wirkt bei Übermaß billig.
Nur in Übergängen, nie im Ruhezustand, nie bei Fließtext.
