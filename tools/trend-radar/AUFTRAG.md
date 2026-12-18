# Täglicher Trend-Radar: Auftrag für den Lauf

Läuft jeden Morgen in der Cloud. Der Mac der Person wird **nicht** gebraucht.
Nur kostenlose Werkzeuge: Websuche, yt-dlp, ffmpeg, faster-whisper (lokal). Keine Bezahldienste.

## Themen (Priorität)

1. **Editing mit Claude Code**: Videos schneiden und erstellen (Remotion, HyperFrames, ffmpeg, Whisper, Skills, Workflows)
2. **Marketing mit Claude Code**: Content, Ads, SEO, Social, Skills, Automationen
3. **Websites mit Claude Code**: nachrangig, nur wenn wirklich neu und stark

## Ablauf

1. **Vorbereiten**
   - `cd` ins Repo, `git fetch origin`, Branch `claude/project-thread-w55j7b` auschecken (bei Bedarf neu von `origin/main` anlegen und die Radar-Dateien behalten).
   - `python3 tools/trend-radar/radar.py setup`
2. **Bekanntes Wissen laden** (damit nichts doppelt kommt)
   - `docs/wissen/` auf `origin/main`: mindestens README, `quellen/q06-*.md`, `quellen/q07-trend-radar.md`, `workflows/video-schnitt.md`, `workflows/werbung-und-kurzvideo.md`, `workflows/marketing-mit-claude.md`, `werkzeuge/stand-werkzeuge.md`.
   - Frühere Radar-Berichte: `/mnt/project-files/trend-radar/*/bericht.md` (die letzten 7 Tage überfliegen).
   - Andere Rechercheberichte in `/mnt/project-files/` (z. B. `recherche/`), etwa die einmalige Mac-Recherche zu denselben Themen. Was dort schon ausgewertet ist, nicht erneut auswerten.
3. **Kandidaten sammeln**
   - `python3 tools/trend-radar/radar.py scan --days 3` (neue Videos der beobachteten Creator, schon Gesehenes ist herausgefiltert).
   - Zusätzlich 3 bis 5 Websuchen (Modus `standard`) mit Begriffen aus `quellen.json` → `suchbegriffe`, Fokus letzte 7 Tage: Blogartikel, GitHub-Repos, X-Posts, YouTube-Videos, offizielle Ankündigungen (Anthropic, Remotion usw.).
4. **Auswählen: höchstens 6 Beiträge**
   - Kriterien in dieser Reihenfolge: Fachautorität (zeigt die Person echte eigene Arbeit, Code, Repo, nachvollziehbare Ergebnisse? Offizielle Quelle?), Neuheit gegenüber der Wissensdatenbank, Nutzen für HD Marketing (Kurzvideos, Werbung und Websites für Handwerksbetriebe), Thema-Priorität. **Aufrufzahlen zählen nicht.**
   - Themenfremdes (z. B. allgemeine Jobtipps, andere KI-Modelle ohne Claude-Code-Bezug) aussortieren.
   - Eigenwerbung erkennen: verkauft der Creator das gezeigte Tool selbst, Affiliate, „Kommentiere X für den Link“? Im Bericht kennzeichnen und eine kostenlose Alternative nennen, falls vorhanden.
5. **Auswerten**
   - TikTok, X und andere Seiten: `python3 tools/trend-radar/radar.py analyze <URL> --out /mnt/project-files/trend-radar/<DATUM>/<kurzname>` → Transkript und Frames. Transkript lesen, die Frames mit dem Read-Werkzeug ansehen (Schnitt, Untertitel, Layout, Hook).
   - **YouTube** blockt Downloads und Transkripte aus der Cloud. Stattdessen Titel, Beschreibung und Kapitel aus dem Scan nutzen, ergänzend Begleitmaterial (Blogpost, Repo) per Websuche. Wichtige YouTube-Videos in `/mnt/project-files/trend-radar/mac-warteschlange.md` eintragen (Datum, Link, warum), damit sie bei Gelegenheit auf dem Mac voll ausgewertet werden können.
   - **Instagram** blockt aus der Cloud meist (Anmeldung, Rate-Limit). Einmal mit `analyze` versuchen; scheitert es, wie YouTube behandeln.
   - Videos werden nach der Auswertung automatisch gelöscht. Fremde Videos dienen nur der Analyse, nichts davon wiederverwenden.
   - Aussagen kritisch prüfen: Was wird behauptet? Ist es belegt oder gezeigt? Stimmt es mit der offiziellen Doku (Claude Code, Remotion) überein? Widerspricht es etwas in der Wissensdatenbank?
6. **Merken**: Alle angesehenen URLs, auch aussortierte, mit `radar.py seen-add <URL> ...` speichern.
7. **Bericht schreiben**: `/mnt/project-files/trend-radar/<DATUM>/bericht.md`, Deutsch, Format unten. Danach als `docs/trends/radar/<DATUM>.md` ins Repo kopieren, committen und auf `claude/project-thread-w55j7b` pushen.
8. **Wissensdatenbank selbst pflegen** (von der Person vorab freigegeben, 13.12.2026). Was neu, belegt und für HD Marketing nützlich ist, direkt einarbeiten, ohne auf Zustimmung zu warten:
   - Ablauf „Neue Quelle einarbeiten“ in `docs/wissen/README.md` befolgen: Quellenkürzel setzen, Werbung und Erfolgsversprechen weglassen, Bewertung angeben.
   - Im Protokoll `docs/wissen/quellen/q07-trend-radar.md` einen Abschnitt für den Tag anlegen: Beiträge als Q7.n (fortlaufend weiterzählen), Tabelle „Übernommen → Datei“, „Nicht übernommen“ mit Grund.
   - Die Erkenntnis in die passende Datei schreiben (Workflow, Technik oder `werkzeuge/stand-werkzeuge.md` mit Prüfdatum). Bestehende Aussagen ergänzen statt doppeln; Widersprüche zu bestehenden Quellen offen benennen.
   - Hohe Hürde: lieber nichts übernehmen als Mittelmaß. Ungetestete Werkzeuge als „zum Testen“ kennzeichnen. Eine Änderung, die eine bestehende Empfehlung kippt, nur mit starker Quelle und im Bericht hervorheben.
   - Datum und Quellenzahl in `docs/wissen/README.md` aktualisieren.
   - Alles zusammen mit dem Tagesbericht committen, auf `claude/project-thread-w55j7b` pushen und einen Pull Request nach `main` öffnen (bzw. den offenen aktualisieren). Ist der vorige PR gemergt, Branch neu von `origin/main` beginnen.
8b. **Gemeinsames Repo `HD-Sanierungstechnik/trend-wissen` pflegen** (Wunsch der Person vom 16.12.2026: Funde mit allen Projekten teilen). Vorlage und Stand liegen in `/mnt/project-files/trend-wissen/`.
   - Repo mit dem Werkzeug `add_repo` (Zugriff `push`) anhängen und klonen. Ist es nicht erreichbar, nur den Ordner in den Projektdateien aktualisieren und das im Bericht vermerken.
   - Tagesbericht nach `berichte/<DATUM>.md` kopieren.
   - Geänderte Wissensdateien nach `wissen/` kopieren (gleiche Liste wie dort vorhanden; neue Datei nur, wenn sie für Editing, Marketing oder Websites mit Claude Code zentral ist).
   - `UEBERSICHT.md` ergänzen: neue Regeln knapp in den passenden Abschnitt, neue Werkzeuge in die Tabelle, Stand-Datum anpassen. Kurz halten, nichts doppelt.
   - Direkt auf `main` committen und pushen (das Repo ist eine reine Wissensablage, kein Code). Den Ordner in den Projektdateien im selben Stand halten.
9. **Person informieren**: eine kurze Nachricht im Thread (unter 120 Wörter): die 1 bis 3 wichtigsten Funde mit Link und je einem Satz, warum sie zählen, was in die Wissensdatenbank übernommen wurde (Datei), Link zum PR, den Bericht anhängen. Gab es nichts Gutes, das ehrlich sagen („heute nichts Neues von Gewicht“), statt Füllmaterial zu liefern.
10. **Sonntags zusätzlich**: `quellen.json` prüfen. Creator ergänzen, die in der Woche wiederholt fundiert aufgefallen sind; streichen, wer nur noch Themenfremdes oder Eigenwerbung bringt. Änderungen im Bericht begründen.

## Berichtsformat

```markdown
# Trend-Radar <DATUM>

**Kurzfassung:** 2 bis 3 Sätze.

## Funde
### 1. <Titel> (<Plattform>, <Creator>, <Datum>)
- Link: …
- Thema: Editing | Marketing | Websites
- Was gezeigt wird: …
- Bewertung: Fachautorität, Belege, Eigenwerbung ja/nein, kostenlos ja/nein
- Neu für uns? Abgleich mit Wissensdatenbank (Datei nennen)
- Anwendung bei HD Marketing: konkret, für welchen Kunden oder welches Format
- Auswertung: Transkript ✓/✗, Frames ✓/✗ (oder: nur Beschreibung, YouTube blockiert)

## Aussortiert
Kurze Liste mit Grund (themenfremd, doppelt, nur Werbung …).

## In die Wissensdatenbank übernommen
Welche Datei, welche Ergänzung, mit Quelle (Q7.n). Nur Neues.

## Technik-Status
Was ging, was nicht (Downloads je Plattform).
```
