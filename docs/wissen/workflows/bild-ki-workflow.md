# Workflow mit Bild-KI

Typ: Workflow · Quellen: [Q1], [eigen] · Werkzeug-Stand: [stand-werkzeuge.md](../werkzeuge/stand-werkzeuge.md)

## Ablauf

1. **Richtung festlegen** und vom Kunden freigeben lassen, bevor Assets erzeugt werden.
2. **Echte Ausgangsbilder sammeln.** KI verbessert echte Bilder, sie ersetzt sie nicht.
3. **Ebenen erzeugen:** Bild per API in Ebenen zerlegen, als transparente PNGs speichern [Q1].
   Benennung z. B. `hero-01-hintergrund.png`, `hero-02-mittelgrund.png`, `hero-03-motiv.png`,
   `hero-04-vordergrund.png`.
4. **Prüfen:** Pixelgenau deckungsgleich? Ränder sauber? Motiv unverändert (Gesicht, Logo, Details)?
5. **Optimieren:** WebP/AVIF, mehrere Größen; Hero-Ebenen eher 2K als 8K. 8K nur für Druck/Großformat.
6. **Einbauen und animieren**, siehe [ebenen-und-parallax.md](../techniken/ebenen-und-parallax.md).

Vorteil laut [Q1]: Kein manuelles Maskieren, kein Qualitätsverlust über viele Bearbeitungsschritte.
Kosten: „nicht das billigste Modell, aber auch nicht teuer“; lohnt sich für wiederverwendbare
Marken-Assets [Q1]. Preise vor Einsatz prüfen.

## Einsatzbereiche

- Studioqualität aus Handyfotos, neue Winkel, Farbvarianten [Q1].
- Personen ohne störenden Hintergrund (Menschen im Hintergrund entfernen), ohne Gesicht oder Körper zu verändern [Q1].
- Varianten für Anzeigen und Creatives [Q1], siehe [werbung-und-kurzvideo.md](werbung-und-kurzvideo.md).

## API-Schlüssel: Sicherheit

- Schlüssel **ausschließlich in `.env`** (z. B. `GOOGLE_AI_STUDIO_API_KEY=`). Vorlage: `.env.example`.
- `.env` steht in `.gitignore`, wird nie committet, nie in Chats, Screenshots, Code oder Frontend-Bundles.
- API-Aufrufe nur aus Skripten oder dem Server, nie aus dem Browser.
- Abrechnungslimit im Anbieterkonto setzen. Bei Verdacht auf Leck: Schlüssel sofort widerrufen und neu erzeugen.
