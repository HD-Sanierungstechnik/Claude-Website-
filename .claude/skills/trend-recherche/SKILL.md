---
name: trend-recherche
description: Use when HD Marketing wants to know what is going viral right now about a topic or client niche (e.g. "Was läuft gerade zu Badsanierung?", "Trend-Check KFZ-Werkstatt", "Ideen für Reels diese Woche"). Scrolls X, TikTok, YouTube, Reddit, Instagram, Hacker News and Product Hunt through Treg and returns a German digest plus ready-to-film reel ideas.
---

# Trend-Recherche („Claude scrollt für dich“)

Beantworte eine Frage: **Was ist zu diesem Thema in den letzten 24 Stunden (oder dem genannten Zeitraum) wirklich sehenswert, und welches Kurzvideo sollten wir daraus machen?**

Die Daten kommen über [Treg](https://github.com/superdesigndev/treg), einen Proxy für Agenten-Werkzeuge (ein Konto, ein Token, viele Plattform-APIs, Abrechnung pro Aufruf). Ein Lauf kostet typischerweise wenige Cent. Die Anmeldung bei Treg macht die Person selbst; frage nie nach Passwörtern oder Tokens.

## 0. Voraussetzung prüfen

- Sind die Treg-MCP-Werkzeuge da (`catalog_search`, `catalog_get`, `call`) oder ist die CLI `treg` installiert (`treg --version`)?
- Wenn nicht: **nicht selbst installieren.** Verweise auf `docs/wissen/werkzeuge/trend-recherche.md` (Abschnitt „Einrichten“) und hör auf.
- Bei HTTP 402 `insufficient_balance`: sag, dass das Treg-Guthaben leer ist, und hör auf.

## 1. Thema schärfen

- Nimm das Thema der Person. Fehlt eins, nimm die Nischen aus `docs/wissen/werkzeuge/trend-themen.md`.
- Schreib 3 bis 6 Suchbegriffe so, wie Menschen Posts betiteln, **deutsch und englisch gemischt** (deutsche Begriffe für Kundennischen, englische für Tools und Marketing). Keine Zeitwörter wie „heute“ in die Suche; den Zeitraum regelt das Skript.
- Bestimme, wo das Thema lebt: 2 bis 4 Subreddits, 2 bis 3 TikTok-Hashtags, passende X-Accounts, bei Tools zusätzlich Product Hunt und „Show HN“.

## 2. Parallel scrollen

Finde die Endpunkte über den Katalog, nicht aus dem Gedächtnis:

```
catalog_search "search tiktok videos by keyword"
catalog_search "search x posts"
catalog_search "subreddit top posts"
catalog_search "youtube search videos"
catalog_search "instagram hashtag posts"
```

Lies mit `catalog_get <id>` Parameter und Preis, dann rufe alle Plattformen parallel mit `call` auf. Bei Reddit `sort=top` und `timeframe=day` (bzw. `week`). Ziel: 15 bis 30 Aufrufe pro Lauf, nicht mehr.

Schreib jede Antwort roh nach `/tmp/trend/<plattform>-<n>.json`.

## 3. Zusammenführen

Wandle jede Antwort in Zeilen dieses Formats um (eine JSON-Datei pro Plattform, Liste von Objekten):

```json
{"platform": "tiktok", "id": "…", "url": "…", "text": "Titel oder Caption",
 "author": "…", "created_at": "2026-12-13T08:00:00Z oder Unix-Sekunden",
 "views": 0, "likes": 0, "comments": 0, "shares": 0}
```

Dann:

```
python3 .claude/skills/trend-recherche/scripts/merge.py /tmp/trend/norm-*.json \
  --since 24h --seen ~/.trend-recherche/<thema-slug>.json --top 60
```

Das Skript entfernt Doppelte und schon Gesehenes, wirft Posts außerhalb des Zeitraums raus und sortiert nach Engagement **relativ zur eigenen Plattform** (ein Reddit-Post mit 2.000 Upvotes schlägt sonst nie ein TikTok mit 2 Mio. Views). Es merkt sich die gezeigten Posts, damit der nächste Lauf nur Neues bringt.

## 4. Selbst urteilen

Lies die Top 60 von Hand:

- Fasse Posts zur selben Sache zu einer **Geschichte** zusammen.
- Wirf Eigenwerbung, Gewinnspiele, Rage-Bait ohne Inhalt und reine Reposts raus.
- Lies bei den 2 bis 3 größten Posts die Top-Kommentare: Was lobt, fragt, kritisiert das Publikum? Das ist der Stoff für Hooks.

## 5. Ausgabe (auf Deutsch)

```
Trend-Check: <Thema> · letzte 24 h · <N> Posts gescannt · <Plattformen> · Kosten ≈ <$>

1. <Geschichte in einem Satz> — warum sie zieht (Neugier, Angst vor Fehlern, Vorher/Nachher, Status …)
   Belege: <2–3 Links mit Plattform und Zahlen>
2. …  (3 bis 8 Geschichten, wichtigste zuerst)

Sehenswert: <2–3 Clips, die man sich als Vorlage ansehen sollte>
Stimmung: <ein Satz>

Reel-Ideen für <Kunde/Nische>:
- Hook (erste 1,5 s): „…“ · Format: <Vorher/Nachher | Fehler-Liste | POV | Zahlen-Countdown> · Beleg: <Link>
- … (genau 3 Ideen)

Abdeckung: <welche Plattformen geliefert haben, welche leer waren>
```

Regeln für die Reel-Ideen: Jede Idee muss sich mit Handy und Kunde vor Ort drehen lassen, einen konkreten Nutzen für den Endkunden zeigen und an einen belegten Trend anknüpfen. Keine Idee ohne Link.

Speichere den Bericht zusätzlich unter `docs/trends/<JJJJ-MM-TT>-<thema-slug>.md`, wenn im Repository gearbeitet wird.
