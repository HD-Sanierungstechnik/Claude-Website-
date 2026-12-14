# Werkzeuge, Modelle, Dienste (datiert)

Typ: Werkzeug-Stand · **Diese Angaben veralten schnell. Vor jedem Einsatz per Websuche prüfen und
das Datum aktualisieren.**

| Werkzeug | Wofür | Stand / geprüft | Bewertung | Quelle |
|---|---|---|---|---|
| **Nano Banana 3** (Google, Gemini API / Google AI Studio, Modell-ID laut Cloud-Doku `gemini-nano-banana-3`) | Bilder in Ebenen zerlegen, Freistellen, Umfärben, Produkt-/Personenkonsistenz, SVG | Seit 08.12.2026 allgemein verfügbar. Auflösung 1K/2K nativ, bis 8K **hochskaliert**. SynthID + C2PA in allen Ausgaben. Preis nicht gefunden. Geprüft 09.12.2026 | Mit Bedingungen: stark für Ebenen und Konsistenz, nur auf echtem Material | [Q1] |
| **Claude Code** (Desktop-App) | Planen, Bauen, Testen | [Q2] nutzt „Opus 5.5“, [Q3] „Fable“ (laut Video nur im Max-Plan oder per Zusatz-Credits, „Opus“ im Pro-Plan), jeweils höchste Denkstufe. Stand Videos, Dezember 2026; Tarife ändern sich | Empfohlen. Stärkstes verfügbares Modell für Design und Bau, kleinere für Routine | [Q2][Q3] |
| **frontend-design** (Skill von Anthropic) | Gestaltungsregeln gegen generischen Look | In dieser Umgebung verfügbar, 09.12.2026 | Empfohlen als Ergänzung zu dieser Datenbank | [Q2] |
| **UI UX Pro Max** (Skill von Drittanbieter, GitHub `nextlevelbuilder/ui-ux-pro-max-skill`) | Durchsuchbare Sammlung: laut README u. a. 194 Farbpaletten, 74 Schriftpaare, 141 UX-Regeln, 34 Landingpage-Muster; Python-Suchskript; MIT-Lizenz | Geprüft 09.12.2026 | Mit Bedingungen: vor Installation Code lesen; Paletten/Muster nur als Ausgangspunkt, sonst droht genau der Einheits-Look | [Q2] |
| **apple-design** (Skill von Drittanbieter, GitHub `dickwu/apple-design-skill`, im Repo unter `.agents/skills/apple-design-skill`, für Claude Code verlinkt als `.claude/skills/apple-design`, PR 4) | Design-Review nach Apples Human Interface Guidelines: fünf Prüflinsen (Barrierefreiheit, Plattform, Gestaltung/Handwerk, Interaktion, Text), Kontrast mit Zahlen, Mindestgrößen für Klickflächen, „Ist das ein Template?“-Prüfung; Web-Bau im Apple-Stil; MIT-Lizenz | Geprüft 10.12.2026 (Commit 244c446). Apples HIG-Texte, Skripte und Plugin bewusst entfernt; der Skill arbeitet dann aus Modellwissen und kennzeichnet Zitate als ungeprüft. Texte-Teil ist für brasilianisches Portugiesisch | Mit Bedingungen: als Prüfwerkzeug neben `qualitaetscheck.md` nutzen; Apple-Look nicht als Standard übernehmen, Designidentität kommt aus dem Kundenprojekt | [eigen] |
| **21st.dev** | Komponenten-Bibliothek (Sektionen, Buttons, Hintergründe), Code oder Prompt kopierbar | Meist MIT, Lizenz steht je Komponente; geprüft 09.12.2026 | Mit Bedingungen: Inspiration und Technikvorlage, auf eigene Tokens umbauen, Lizenz je Komponente prüfen | [Q2] |
| **motionsites.ai** | Sammlung animierter Hero-Sektionen als Prompts/Code | Existiert, geprüft 09.12.2026; Lizenz der Vorlagen vor Nutzung prüfen | Mit Bedingungen: wie 21st.dev | [Q2] |
| **Pexels** | Lizenzfreie Fotos/Videos | Regeln: Personen nicht in schlechtem Licht, keine angedeutete Empfehlung, nicht als Marke nutzen. Geprüft 09.12.2026 | Mit Bedingungen: Notlösung, echte Fotos haben Vorrang | [Q2] |
| **Meshy** | 3D-Modell aus einem Foto | Free: 100 Credits/Monat, Downloads nur eingeschränkt, Free-Modelle unter CC BY 4.0 (Namensnennung nötig). Geprüft 09.12.2026 | Mit Bedingungen: Qualität im Video selbst „nicht glänzend genug“; für Premium-Hero meist Bildsequenz/Video besser | [Q2] |
| **Higgsfield** (Plattform für Bild-/Video-KI, Anbindung an Claude per MCP-Connector) | Bilder, Bild-zu-Video, Upscaling, Freistellen; Modelle u. a. Seedance, Kling 3.0 Motion Control | Laut Hilfe-Seite: MCP braucht aktives Bezahl-Abo, jede Generierung kostet Credits, Claude hat kein eigenes Credit-Limit (nur per Anweisung). Lizenz/kommerzielle Nutzung dort nicht genannt. In diesem Projekt ist ein Higgsfield-Connector nur lesend verbunden (kann nicht generieren). Geprüft 09.12.2026 | Mit Bedingungen: Credit-Budget je Projekt festlegen, vor jeder Generierung Kosten nennen; Nutzungsrechte vor Kundeneinsatz klären | [Q3] |
| **Hosting-Anbieter mit Claude-Connector** | Website und Domain direkt aus Claude einrichten | In [Q2] und [Q3] derselbe Anbieter (Werbung mit Rabattcode) | Anbieter je Projekt nach EU-/DSGVO-Kriterien wählen, Werbung nicht übernommen | [Q2][Q3] |
| **ffmpeg + Whisper** (`whisper-cli`, Modell `large-v3-turbo`) | Rohschnitt, Untertitel, Lautstärke, Export | Kostenlos, läuft ohne Cloud. Auf dem Mac der Agentur getestet 13.12.2026: 33 Sekunden Sprache in 9,5 Sekunden mit Zeitstempel pro Wort. Erkennt keine Bildinhalte | Empfohlen, Ablauf in [video-schnitt.md](../workflows/video-schnitt.md) | [Q6][eigen] |
| **HyperFrames** (HeyGen, GitHub `heygen-com/hyperframes`) | Animierte Grafiken und Kurzvideos aus HTML | Apache 2.0, kostenlos, ohne Grenze bei der Firmengröße. Braucht Node.js (auf dem Mac noch nicht installiert). Geprüft 13.12.2026, selbst noch nicht getestet | Empfohlen zum Testen: erst an einem echten Kundenvideo prüfen, vor der Installation Code lesen | [Q6] |
| **ContentSkills** (Blotato, GitHub `blotato/contentskills`) | Claude Code schneidet aus Rohclip + Referenz-Reel ein fertiges Reel, mit Storyboard vor dem Rendern | AGPL-3.0, Schnitt läuft lokal (FFmpeg, lokale Transkription), ca. 1,5 bis 2 GB Download; Posten über Blotato kostet. Geprüft 13.12.2026, selbst noch nicht getestet | Zum Testen: an einem Kundenclip mit unserem Ablauf vergleichen; AGPL beachten, wenn Code an Kunden geht; Werbung des Herstellers nicht übernehmen | [Q7] |
| **claude-video** (`/watch`, GitHub `bradautomates/claude-video`) | Claude „sieht“ ein Video: Einzelbilder mit Zeitmarken plus Transkript | MIT, rund 7.300 Sterne, kostenlos. Geprüft 13.12.2026. Unser Trend-Radar macht dasselbe mit eigenem Skript | Empfohlen für Referenz- und Konkurrenzanalyse; vor Installation Code lesen | [Q7] |
| **rea-video** (GitHub `JuneYaooo/rea-video`) | Video Shot für Shot zerlegen (gefilmt, KI, Code-Animation), Drehplan zum Nachbauen | Open Source, kostenlos. Geprüft 13.12.2026, selbst noch nicht getestet | Mit Bedingungen: nur Struktur und Technik übernehmen, keine fremden Inhalte | [Q7] |
| **claude-editing-skills** (Artem Novitckii, GitHub `artemnovitckii/claude-editing-skills`) | Elf Skills: Sprecher-Clip → fertiges Reel-Format (Split-Screen, Erklärer, Ranking-Liste, Trial-Reels u. a.), Rendern mit HyperFrames, Sicherheitszonen-Prüfung | MIT, rund 50 Sterne. Braucht ffmpeg, Node 22+, Python; Transkript über Groq (kostenloser Schlüssel, externes Konto), Freistellungsmodell RobustVideoMatting unter GPL-3.0. Geprüft 14.12.2026, selbst noch nicht getestet | Zum Testen: gut dokumentiert, Formate passen zu Handwerker-Reels; Groq durch lokales Whisper ersetzen, Code vor Installation lesen | [Q7] |
| GSAP + ScrollTrigger, Lenis, Three.js | Animation, weiches Scrollen, 3D | Versionen beim Projektstart festlegen | Empfohlen, wo nötig | [eigen] |
| Playwright, Lighthouse, axe | Screenshots, Performance, Barrierefreiheit | – | Empfohlen (Pflicht) | [Q1][eigen] |

Quellen der Prüfung:
[9to5Google 08.12.2026](https://9to5google.com/2026/12/08/nano-banana-3-launch/) ·
[Google Blog](https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/) ·
[Google Cloud Doku](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) ·
[UI UX Pro Max README](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) ·
[apple-design-skill README](https://github.com/dickwu/apple-design-skill) ·
[21st.dev Hilfe](https://help.21st.dev/community) ·
[Pexels Regeln](https://help.pexels.com/hc/en-us/articles/360042332714-What-are-the-rules-for-using-Pexels-photos-or-videos) ·
[Meshy Free-Plan](https://intercom.help/meshy/en/articles/15696428-what-is-included-on-the-free-plan) ·
[Higgsfield: Claude verbinden](https://higgsfield.ai/creator-hub/help-center/mcp-cli/how-do-i-connect-higgsfield-to-claude) ·
[HyperFrames README](https://github.com/heygen-com/hyperframes) ·
[ContentSkills](https://www.blotato.com/contentskills) ·
[claude-video](https://github.com/bradautomates/claude-video) ·
[rea-video](https://github.com/JuneYaooo/rea-video) ·
[claude-editing-skills](https://github.com/artemnovitckii/claude-editing-skills)
