# Videos (Remotion)

Werbe- und Kurzvideos als React-Code: Reels, Shorts, Ads, Website-Hero-Clips.
Eingerichtet mit Remotion 4.0.549 (Dezember 2026) über das offizielle `create-video`.

## Schnellstart

```bash
cd videos
npm i --loglevel=error
npm run dev                                   # Remotion Studio im Browser (Vorschau, Timeline, Bearbeiten)
npx remotion render Beispiel-Reel out/reel.mp4  # fertiges MP4 rendern
```

Gerenderte Dateien landen in `out/` und werden nicht eingecheckt.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `src/Root.tsx` | Alle Kompositionen (Format, fps, Länge), nach Ordnern sortiert |
| `src/beispiel-reel/` | Vorlage: 9:16-Reel für Handwerk/Sanierung, 9,3 s |
| `public/fonts/` | Lokale Schriften (Barlow, SIL Open Font License) |
| `remotion.config.ts` | Render-Einstellungen |

Neues Kundenvideo: Ordner `src/<kunde>-<thema>/` anlegen, Szenen als eigene Komponenten,
in `Root.tsx` als eigene `<Composition>` registrieren (gern in einem `<Folder name="Kunde">`).

## Die Vorlage „Beispiel-Reel“

Dramaturgie nach unserer Wissensdatenbank (`docs/wissen/workflows/werbung-und-kurzvideo.md`):

1. **Hook (0 bis 2,5 s):** Frage, auf die der Zuschauer „ja“ sagt, plus sichtbar wachsender Schaden.
2. **Vorher/Nachher (3 s):** Wisch-Übergang mit Signallinie. Die Flächen sind Platzhalter:
   hier **echte Projektfotos** einsetzen (`<Img src={staticFile("projekt/vorher.jpg")} />`), nie KI-Fälschungen.
3. **Belege (2,2 s):** drei kurze Zeilen, gestaffelt, alle aus derselben Richtung.
4. **Abschluss (2,5 s):** eine einzige Handlung, kommt zuletzt an und bekommt den Fokus.

Hochformat 1080 × 1920, Text liegt im sicheren Bereich (≥ 96 px vom Rand), jede Aussage steht als
Text im Bild, damit das Video auch ohne Ton funktioniert.

## Regeln für Remotion-Code

- Animation nur über `useCurrentFrame()` + `interpolate()`. CSS-Transitions rendern nicht.
- `interpolate()` kann nur Zahlen und Einheiten-Strings wie `"0px 30px"` interpolieren,
  keine `clip-path`-Strings (stattdessen `width`, `translate`, `scale`).
- Styles inline schreiben und Elemente als `Interactive.Div` mit `name`: dann lassen sie sich in
  Remotion Studio direkt anklicken, verschieben und ändern.
- Schriften lokal aus `public/fonts` laden (`@remotion/fonts`), nicht vom Google-CDN:
  rendert offline und zuverlässig.
- Pakete immer mit `npx remotion add <paket>` installieren, damit die Versionen zusammenpassen.
- Ausführliche Anleitungen liefern die offiziellen Remotion-Skills unter `.agents/skills/remotion-*`
  (in Claude Code automatisch verfügbar über `.claude/skills`).

## Lizenz

Remotion ist kostenlos für Firmen bis 3 Personen. Größere Firmen brauchen eine Company License:
https://www.remotion.dev/docs/license
