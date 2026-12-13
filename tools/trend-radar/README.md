# Trend-Radar

Tägliche, automatische Recherche zu **Editing**, **Marketing** und (nachrangig) **Websites mit Claude Code**.
Läuft als geplante Aufgabe in der Cloud, jeden Morgen gegen 7 Uhr (Berlin). Der Mac muss nicht an sein.

- `AUFTRAG.md`: was der Lauf jeden Tag tut (Auswahlkriterien, Ablauf, Berichtsformat)
- `quellen.json`: beobachtete Creator und Suchbegriffe (pflegbar)
- `radar.py`: Scan, Download, Transkript (faster-whisper) und Frames (ffmpeg)

Ergebnisse: `/mnt/project-files/trend-radar/<Datum>/bericht.md` und Kopie in `docs/trends/radar/`.

## Was aus der Cloud geht (getestet am 13.12.2026)

| Plattform | Finden | Video + Transkript |
|---|---|---|
| TikTok | ✓ (Creator-Profile) | ✓ |
| YouTube | ✓ (RSS-Feeds, Titel, Beschreibung, Aufrufe) | ✗ YouTube blockt Cloud-Server → Mac-Warteschlange |
| Instagram | ✗ (Anmeldung/Rate-Limit) | ✗ meist blockiert |
| X, Blogs, GitHub | über Websuche | Text ✓, X-Videos im Lauf testen |

YouTube-Videos, die eine volle Auswertung verdienen, landen in `/mnt/project-files/trend-radar/mac-warteschlange.md`.
