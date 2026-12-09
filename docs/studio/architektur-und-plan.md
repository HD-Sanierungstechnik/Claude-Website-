# Website-Studio: Analyse, Architektur und Entwicklungsplan

Stand: 9. Dezember 2026 · Status: **Entwurf zur Freigabe**, es wurde noch kein Code gebaut.

---

## 1. Ausgangslage (Analyse)

**Repository `main`:** enthält nur eine `README.md`. Es gibt keinen bestehenden Code, keine
Abhängigkeiten und nichts, was überschrieben werden könnte. Wir starten auf freiem Feld.

**Offener PR 1** (`claude/project-thread-cqqomq`) bringt:

- `CLAUDE.md`: Pflichtregeln (drei Leitfragen, Ebenen, kein KI-Slop, Mobile zuerst, Schlüssel nur in `.env`)
- `docs/design-wissen.md`: das bereits ausgewertete YouTube-Transkript als Leitfaden
- `.env.example`, `.gitignore`

Das Transkript selbst liegt nicht im Repo, nur seine Auswertung. Dieser Plan baut auf der Auswertung
auf und erfindet nichts dazu. **Empfehlung: PR 1 zuerst mergen**, damit Leitfaden und Regeln für alle
weiteren Schritte gelten.

### Was aus dem Transkript wirklich umsetzbar ist

| Erkenntnis aus `design-wissen.md` | Art | Wird im Studio zu … |
|---|---|---|
| Bild in Ebenen zerlegen (Hintergrund, Mittelgrund, Text, Motiv, Vordergrund) | Technik | Ebenen-Pipeline in der Medienverwaltung + Baustein `LayerScene` |
| Text hinter Ebenen, als echter HTML-Text | Technik | Baustein `LayerScene` mit Text-Slot zwischen den Ebenen |
| Parallax mit Faktoren (hinten 0.1–0.2, vorne 0.8–1.2), dezent | Technik | Voreinstellungen im Baustein, vom Konzept begrenzt |
| Scroll-Animationen: CSS scroll-driven → IntersectionObserver → GSAP/ScrollTrigger | Technik | Bewegungs-Bausteine `Reveal`, `ScrollScene`, `StickyScene` |
| Nur `transform`/`opacity`, `prefers-reduced-motion`, alles ohne JS lesbar | Technik | Feste Regeln im Bausteinkasten + automatischer Test |
| Hover-Mikrointeraktionen 150–300 ms, Touch-Alternative | Technik | Baustein-Regeln + Prüfung im Qualitätscheck |
| Nano Banana 3 über Gemini-API: Ebenen, Freistellung, Umfärben, Konsistenz | Technik (Stand prüfen) | Bild-KI-Anbindung, serverseitig, Schlüssel nur in `.env` |
| Jedes KI-Bild mit Original vergleichen, Abweichung = verwerfen | Workflow | Prüfschritt mit Vorher/Nachher-Ansicht, Freigabe durch dich |
| Mobile auf 375/390/430/768 px + Desktop, Playwright-Screenshots | Technik | Automatischer Testlauf nach jedem Build und jeder Änderung |
| Qualitätscheck vor Abgabe (Abschnitt 9) | Workflow | Abgabe-Checkliste im Studio, teils automatisch geprüft |
| Drei Leitfragen, psychologische Hebel, Vertrauen vor Effekt | Prinzip | Fester Bestandteil des Creative-Director-Schritts und der Selbstkritik |
| Verbote: keine Fälschung, kein Slop, keine Effekte ohne Zweck | Prinzip | Verbotsliste, die jede KI-Stufe mitbekommt und prüft |
| Externer Skill „ScrollCraft“ | nicht nötig | wird nicht verwendet (steht so im Leitfaden) |

---

## 2. Grundidee: Warum die Seiten nicht nach KI aussehen werden

Generatoren sehen gleich aus, weil sie **fertige Abschnitte zusammenstecken** (Hero, 3 Karten,
Testimonials, CTA). Das Studio macht das bewusst anders:

1. **Konzept vor Code.** Die KI arbeitet zuerst als Creative Director und schreibt ein begründetes
   Konzept. Code entsteht erst nach deiner Freigabe.
2. **Drei Richtungen statt einer.** Für jedes Projekt entstehen drei deutlich verschiedene
   Gestaltungsrichtungen. Du wählst oder mischst. Das verhindert den „Durchschnitts-Look“.
3. **Jede Seite ist echter, eigener Code.** Kein Baukasten aus festen Sektionen. Wiederverwendet
   wird nur Technik (Ebenen, Scroll-Szenen, Formulare, SEO), nie das Aussehen.
4. **Eigene Gestaltungs-Tokens pro Projekt:** Farben, Schriftpaar, Abstands-Rhythmus, Radius,
   Bewegungstempo werden für jedes Projekt neu festgelegt.
5. **Verbotsliste gegen KI-Klischees:** z. B. lila-blaue Verläufe, Glas-Karten ohne Grund,
   zentrierte Hero-Sektion mit zwei Buttons, Emoji-Icons, Floskeln wie „innovativ“ oder
   „Ihr Partner für …“. Jede Stufe prüft dagegen.
6. **Kritiker-Schleife:** Nach jedem Build macht das System Screenshots (Mobil + Desktop) und eine
   zweite KI-Instanz bewertet sie hart nach den drei Leitfragen. Die schwächste Stelle wird
   verbessert, bevor du das Ergebnis siehst.
7. **Echte Medien zuerst.** KI verbessert vorhandene Fotos, sie erfindet keine Projekte oder Personen.

---

## 3. Architektur

### 3.1 Zwei getrennte Welten

```
┌──────────────────────────── Website-Studio (das Werkzeug) ───────────────────────────┐
│  Oberfläche (Next.js)  →  Projekt-Workspaces, Briefing, Medien, Konzept, Vorschau,   │
│                            Bearbeitungsmodus, Versionen                              │
│  KI-Pipeline (Server)  →  Analyse · Creative Direction · Bild-KI · Build-Agent ·     │
│                            Kritiker · Änderungs-Agent                                │
│  Daten                 →  SQLite (Projekte, Briefings, Konzepte, Jobs)               │
│                            Dateien (Medien) · Git je Kundenseite (Versionen)         │
└──────────────────────────────────────────────────────────────────────────────────────┘
                                        │ erzeugt und bearbeitet
                                        ▼
┌──────────────────── Kundenseite (das Produkt, je Kunde ein eigenes Projekt) ─────────┐
│  Astro (statisch, kaum JavaScript, sehr schnell)                                     │
│  + gemeinsamer Technik-Bausteinkasten (Ebenen, Scroll, Formulare, SEO, Bilder)       │
│  + eigene Gestaltung, eigene Komponenten, eigene Tokens                              │
│  → Export als fertige Seite, auf beliebigem Hosting lauffähig                        │
└──────────────────────────────────────────────────────────────────────────────────────┘
```

### 3.2 Technologien (Versionen werden beim Aufsetzen festgelegt)

| Bereich | Wahl | Grund |
|---|---|---|
| Studio-Oberfläche + Server | **Next.js 16** (App Router), TypeScript | Oberfläche und Server-Logik in einem; ausgereift |
| Studio-Gestaltung | eigenes, kleines Designsystem (kein Standard-UI-Kit-Look) | „darf nicht wie ein AI-Dashboard aussehen“ |
| Datenbank | **SQLite + Drizzle ORM** | keine Serverkosten, Datei-Backup genügt; später Postgres möglich |
| Hintergrund-Jobs | eigener Job-Runner im Server, Fortschritt live (Server-Sent Events) | Konzept und Build dauern Minuten, die Oberfläche bleibt bedienbar |
| Text-/Bild-Analyse, Konzept, Kritik | **Claude API** (stärkstes aktuelles Modell) | Bildverständnis, lange strukturierte Konzepte |
| Code schreiben und ändern | **Claude Agent SDK** | ein Agent mit Dateizugriff, Build- und Testwerkzeugen arbeitet gezielt in einer Kundenseite |
| Bild-KI | **Nano Banana 3 über Gemini-API** (Stand vor Einsatz prüfen) | Ebenen, Freistellung, Konsistenz laut Leitfaden |
| Bildverarbeitung | sharp (Formate, Größen, Farben auslesen) | AVIF/WebP, `srcset` |
| Video | ffmpeg (Vorschaubilder, Komprimierung, Poster-Frame, WebM/MP4) | schnelle Ladezeiten |
| Kundenseiten | **Astro**, CSS mit Tokens, GSAP + ScrollTrigger nur wo nötig, Lenis optional | statisch = schnell, SEO-stark, leicht zu hosten |
| Schriften | lokal gehostet (Fontsource), kuratierte Auswahl hochwertiger Schriften | DSGVO, Qualität |
| Tests | Playwright (Screenshots aller Breakpoints), Lighthouse, axe (Barrierefreiheit) | Qualitätscheck aus dem Leitfaden automatisieren |
| Versionen | **Git je Kundenseite**, jede Änderung ein Commit mit Beschreibung | Vergleichen, Zurückspringen, nichts geht verloren |

### 3.3 Repository-Struktur (Vorschlag)

```
apps/studio/            Next.js-Studio (Oberfläche + Server + Jobs)
packages/site-kit/      Technik-Bausteine für Kundenseiten (LayerScene, ScrollScene, Reveal,
                        StickyScene, MediaFrame, Form, SeoHead, Fonts) – Verhalten, kein Aussehen
packages/ai/            Prompts, Konzept-Schema, Verbotsliste, Kritiker, Anbindungen Claude/Gemini
packages/quality/       Screenshot-, Lighthouse-, axe- und Regel-Prüfungen
docs/                   design-wissen.md (aus PR 1), dieser Plan, Entscheidungen
data/  (nicht im Git)   Datenbank, Medien, Kundenseiten-Workspaces (je eigenes Git)
```

---

## 4. Der Arbeitsablauf im Studio

| # | Schritt | Was du tust | Was das System tut | Freigabe |
|---|---|---|---|---|
| 1 | Projekt anlegen | Name, Kunde | eigener Workspace | – |
| 2 | Briefing | Formular (alle 13 Felder aus deiner Liste), geführt, mit Beispielen | prüft Lücken, stellt Rückfragen („Wer ist die Zielgruppe genau?“) | – |
| 3 | Medien | Logos, Fotos, Videos hochladen | Analyse je Datei: Motiv, Licht, Farbtemperatur, Perspektive, Qualität, Eignung (Hero/Detail/Hintergrund), Farbpalette; Logo-Farben; Video-Schlüsselbilder | du kannst Tags korrigieren |
| 4 | Referenzen | URLs eintragen | Screenshots der Referenzseiten; Analyse, *was* daran gut ist (Rhythmus, Typo, Bildeinsatz) – nicht kopieren | – |
| 5 | Creative Direction | – | Branchen- und Zielgruppenanalyse, psychologische Hebel, **drei Richtungen** mit Moodboard aus deinen Medien, Farb- und Schrift-Vorschau | **du wählst/mischst** |
| 6 | Konzept ausarbeiten | Anmerkungen | Farbsystem (Kontrast geprüft), Schriftpaar, Bildsprache, Sitemap, Storyline je Seite und Abschnitt, Animationskonzept (jede Animation mit Zweck), Bildsequenzen und Übergänge | **du gibst frei** |
| 7 | Bild-KI (optional) | Bilder auswählen | Ebenen erzeugen, freistellen, Lichtstimmung angleichen; Vergleich mit Original | **du gibst jedes Bild frei** |
| 8 | Bauen | – | Build-Agent schreibt die Astro-Seite, baut, testet auf allen Breakpoints, Kritiker-Schleife (max. 2–3 Runden) | – |
| 9 | Vorschau | ansehen, umschalten Mobil/Tablet/Desktop | Live-Vorschau + Qualitätsbericht | – |
| 10 | Bearbeiten | Anweisung schreiben, optional Abschnitt in der Vorschau anklicken | Änderungs-Agent ändert nur die betroffenen Komponenten, testet, zeigt Vorher/Nachher | **du übernimmst oder verwirfst** |
| 11 | Versionen | benennen, vergleichen, zurückspringen | Git-Historie, Screenshots je Version | – |
| 12 | Abgabe | Checkliste abhaken | automatische Prüfungen aus Abschnitt 9 des Leitfadens, Export | **du gibst ab** |

### Bearbeitungsmodus im Detail

- Jeder Abschnitt der Kundenseite trägt eine feste Kennung. Klick in der Vorschau = Abschnitt gewählt.
- Die KI bekommt: Anweisung + Konzept + nur die Dateien dieses Abschnitts (und die Tokens).
  Globale Wünsche („minimalistischer“, „andere Typografie“) laufen über die Tokens und das Konzept,
  nicht über wildes Umschreiben aller Dateien.
- Vor dem Übernehmen: Build, Tests, Screenshot-Vergleich. Bricht etwas anderes, wird nicht übernommen.
- Jede übernommene Änderung = eine Version mit deiner Anweisung als Beschreibung.

---

## 5. Entwicklungsplan

Jede Phase endet mit etwas, das du anfassen und bewerten kannst.

| Phase | Inhalt | Ergebnis zum Prüfen |
|---|---|---|
| **0 Fundament** | PR 1 mergen; Monorepo, Linting, Tests, CI; Studio-Designsprache (Farben, Schrift, Raster) entwerfen | Klickbarer Studio-Rahmen, Designsprache zur Abnahme |
| **1 Projekte, Briefing, Medien** | Projektliste, Workspaces, Briefing-Formular, Upload, Medienanalyse | Echtes Projekt anlegen und Medien analysiert sehen |
| **2 Creative Direction** | Konzept-Schema, Prompts, Verbotsliste, drei Richtungen, Moodboard, Konzeptansicht | Drei Richtungen für ein echtes Projekt |
| **3 Site-Kit + Build** | Technik-Bausteine (Ebenen, Scroll, Formulare, SEO), Build-Agent, Vorschau, Tests, Kritiker | **Pilot: erste komplette Seite** (Kfz-Werkstatt Thomas Kern, Abenberg; Ausgangsseite: autofit.com/kern-thomas) |
| **4 Bearbeitung + Versionen** | Abschnitt anklicken, gezielte Änderungen, Vorher/Nachher, Git-Versionen | Die sechs Beispiel-Anweisungen aus deiner Liste funktionieren |
| **5 Bild-KI + Video** | Nano-Banana-Anbindung, Ebenen-Pipeline, Freigabe-Ansicht, Videoaufbereitung | Hero mit echten Ebenen und Text dahinter |
| **6 Abgabe + Hosting** | Export, Veröffentlichung, Formulare live, Impressum/Datenschutz | Erste Seite online |

**Qualitäts-Tor nach Phase 3:** Die Pilotseite wird ehrlich mit Agentur-Arbeiten verglichen. Erst wenn
sie besteht, wird das Studio in die Breite ausgebaut. Lieber die Prompts und Bausteine dort nachschärfen
als viele mittelmäßige Funktionen bauen.

---

## 6. Offene Entscheidungen (brauchen deine Antwort)

1. **Wo läuft das Studio, und wer nutzt es?** (Lokal / eigener Server / erst lokal, dann Server;
   nur du oder ein Team mit Login) → per Auswahlkarte gefragt.
2. **API-Schlüssel:** Hast du einen Anthropic-API-Schlüssel (Claude) und einen Google-AI-Studio-Schlüssel
   (Gemini / Nano Banana 3)? Beide werden nur in `.env` eingetragen, nie hier im Chat.
3. **Wo sollen fertige Kundenseiten gehostet werden?** Beim Kunden vorhanden, bei dir zentral,
   oder offen pro Projekt? (Für DSGVO empfehle ich Hosting in der EU.)
4. **Kontaktformulare:** Sollen Anfragen per E-Mail ankommen (einfach), oder zusätzlich im Studio
   gesammelt werden?
5. **Bilder, wenn der Kunde keine hat:** Stockfoto-Dienste (z. B. Unsplash/Pexels-API) als Notlösung
   erlauben, oder nur echte Kundenbilder + Bild-KI-Bearbeitung?
6. **Video-KI:** Sollen auch Videos per KI erzeugt werden, oder nur hochgeladene Videos aufbereitet?
   (Der Leitfaden deckt nur Bild-KI ab; für Video müsste ich einen Dienst erst prüfen.)
7. **Pilotprojekt:** Kfz-Werkstatt Thomas Kern (Abenberg). Die heutige Seite ist eine AUTOFIT-Netzwerkseite
   ohne eigene Fotos. **Entschieden:** Die neue Seite ist eigenständig (ohne AUTOFIT-Logo und -Maskottchen).
   Echte Fotos und Videos liefert der Nutzer später; bis dahin werden Platzhalter klar als solche markiert.

## 7. Bewusste Entscheidungen von mir (bitte prüfen)

- Kundenseiten sind **echter Code je Kunde** (Astro), kein Sektionen-Baukasten: nur so entsteht Maßarbeit.
- Studio in **Next.js**, Daten in **SQLite + Dateien + Git**: wenig Betriebsaufwand, später ausbaubar.
- **Keine Serverless-Plattform** für das Studio (z. B. Vercel): der Build-Agent braucht lange Laufzeit,
  Dateisystem und einen Browser für Tests.
- KI-Aufrufe nur serverseitig, Schlüssel nur in `.env` (aus `CLAUDE.md`).
- Freigabe-Stopps nach Richtung, Konzept, jedem KI-Bild und jeder Änderung: du behältst die Kontrolle.
