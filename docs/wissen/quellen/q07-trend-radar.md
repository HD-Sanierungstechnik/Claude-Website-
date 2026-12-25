# Q7: Täglicher Trend-Radar (laufendes Protokoll)

Art: Automatische tägliche Recherche in der Cloud (`tools/trend-radar/`) · Ausführliche Tagesberichte:
`docs/trends/radar/<Datum>.md` · Auswertung: Transkript (Whisper) und Einzelbilder, bei YouTube nur
Titel und Beschreibung (Cloud-Download blockiert).

Je Tag ein Abschnitt. Übernommen wird nur, was neu ist und dem Qualitätsanspruch der Datenbank genügt.

## 13.12.2026

| Nr. | Beitrag | Creator | Einordnung |
|---|---|---|---|
| Q7.1 | [Rohclip zum Reel mit ContentSkills](https://www.tiktok.com/@sabrina_ramonov/video/7718130910377381151), [Variante mit Stil aus eigenen Reels](https://www.tiktok.com/@sabrina_ramonov/video/7718857667900493086) | Sabrina Ramonov (Gründerin von Blotato) | Eigenwerbung; Editing-Teil laut [Repo](https://github.com/blotato/contentskills) trotzdem Open Source (AGPL-3.0) und lokal |
| Q7.2 | [Claude sieht Videos Bild für Bild](https://www.tiktok.com/@benkimball.ai/video/7717871402623323405) | Ben Kimball | Tool-Name im Video nicht auffindbar, Link nur gegen Kommentar; gemeint ist sehr wahrscheinlich [claude-video](https://github.com/bradautomates/claude-video) |
| Q7.3 | [Videos Shot für Shot zerlegen](https://www.tiktok.com/@benkimball.ai/video/7718587073845939486) | Ben Kimball | Zeigt [rea-video](https://github.com/JuneYaooo/rea-video), Open Source |

**Übernommen:**

| Erkenntnis | Wohin |
|---|---|
| Stil aus 2 bis 3 Referenz-Reels ableiten lassen (Look, Schrift, Untertitel, Tempo) | [video-schnitt](../workflows/video-schnitt.md) |
| Referenz- und Konkurrenzvideos vor dem Skript zerlegen lassen | [werbung-und-kurzvideo](../workflows/werbung-und-kurzvideo.md) |
| Layout-Muster „Grafik oben, Sprecher unten“ (aus den Einzelbildern von Q7.1) | [werbung-und-kurzvideo](../workflows/werbung-und-kurzvideo.md) |
| ContentSkills, claude-video, rea-video | [stand-werkzeuge](../werkzeuge/stand-werkzeuge.md) |

**Nicht übernommen:** Storyboard-Freigabe vor dem Rendern (steht schon als Schritt 4 in video-schnitt).
Instagram per Handysteuerung automatisch bespielen (wahrscheinlich gegen die Nutzungsbedingungen,
Werkzeug nicht auffindbar). Gesponserte Tools (HighLevel). Erfolgsversprechen der Creator.

## 14.12.2026

| Nr. | Beitrag | Creator | Einordnung |
|---|---|---|---|
| Q7.4 | [claude-editing-skills](https://github.com/artemnovitckii/claude-editing-skills) | Artem Novitckii | MIT, rund 50 Sterne, sehr nachvollziehbar dokumentiert (SKILL.md mit Maßen und Geschmacksregeln); Beispielbilder geprüft, selbst noch nicht getestet |

**Übernommen:**

| Erkenntnis | Wohin |
|---|---|
| Formatbaukasten für Sprecher-Reels, jede Grafik an ein gesprochenes Wort gebunden | [werbung-und-kurzvideo](../workflows/werbung-und-kurzvideo.md) |
| Sicherheitszonen für 1080×1920 (oben 220 px frei, Gesicht und Text über y 1500) | [video-schnitt](../workflows/video-schnitt.md) |
| claude-editing-skills als Werkzeug zum Testen | [stand-werkzeuge](../werkzeuge/stand-werkzeuge.md) |

**Nicht übernommen:** Transkription über Groq (externes Konto); bei uns lokales Whisper.

## 15.12.2026

| Nr. | Beitrag | Creator | Einordnung |
|---|---|---|---|
| Q7.5 | [Bang Motion](https://github.com/bangtutorial/bang-motion), gefunden über [TikTok](https://www.tiktok.com/@benkimball.ai/video/7719379481219140894) | bangtutorial | MIT, rund 2.000 Sterne, README mit klar begründeten Regeln; selbst noch nicht getestet |
| Q7.6 | [HyperFrames Community Skills](https://github.com/heygen-com/hyperframes-community-skills) | HeyGen und Community | Apache 2.0, Skills aus der Community, vor Nutzung lesen |
| Q7.7 | [ContentSkills „Automate Instagram“](https://www.tiktok.com/@sabrina_ramonov/video/7719248031727504671) | Sabrina Ramonov | Eigenwerbung, Einplanen kostet |

**Übernommen:**

| Erkenntnis | Wohin |
|---|---|
| Video, keine Folien: durchgehende Welt, bewegte Kamera, bleibendes Motiv, Text in der Szene, Look aus der Marke | [art-direction-gegen-ki-look](../prinzipien/art-direction-gegen-ki-look.md) |
| Bang Motion, HyperFrames Community Skills, Ergänzung ContentSkills | [stand-werkzeuge](../werkzeuge/stand-werkzeuge.md) |

**Nicht übernommen:** Wasserzeichen-Entferner und Foto-Ortung aus einem Skill-Listicle (Rechte und
Privatsphäre). Gesponserte Werbe-Agenten (Creatify, Clay).

## 16.12.2026

| Nr. | Beitrag | Creator | Einordnung |
|---|---|---|---|
| Q7.8 | [Instagram-Agent-Skill](https://github.com/Jakeschincariol/instagram-agent-skill), gefunden über [TikTok](https://www.tiktok.com/@benkimball.ai/video/7719750984032980254) | Jake Schincariol | MIT, gut begründete Methoden (Median-Ranking, Hook-Formeln); selbst noch nicht getestet |
| Q7.9 | [Hill climbing with Claude Code](https://www.youtube.com/watch?v=rjI-Xieb9v8), [Artikel](https://claude.dev/blog/automating-eval-design-and-hillclimbing/) | Anthropic | Offiziell; Video nur über Kapitel und Artikel ausgewertet |

**Übernommen:**

| Erkenntnis | Wohin |
|---|---|
| Referenzen nach Kontomedian ranken, Hook vor dem Dreh bewerten, Anfang der Bildunterschrift | [marketing-mit-claude](../workflows/marketing-mit-claude.md) |
| Instagram-Agent-Skill, `build-eval` und `hillclimb` | [stand-werkzeuge](../werkzeuge/stand-werkzeuge.md) |

**Nicht übernommen:** Tonfall-Datei (steht als Kundenordner schon drin).

## 17.12.2026

| Nr. | Beitrag | Creator | Einordnung |
|---|---|---|---|
| Q7.10 | [video-agent-skills](https://github.com/Melvynx/video-agent-skills) | Melvyn Malherbe (Codelynx) | MIT, ausführliche Doku mit echten Beispiel-Shorts; selbst noch nicht getestet |
| Q7.11 | [Local SEO Skills](https://github.com/garrettjsmith/localseoskills) | Garrett Smith | MIT, Praktiker-Sammlung; US-lastig, Daten-Skills kostenpflichtig |

**Übernommen:**

| Erkenntnis | Wohin |
|---|---|
| Richtwert für Sprechpausen und Tempo als Prüfpunkt | [video-schnitt](../workflows/video-schnitt.md) |
| video-agent-skills, Local SEO Skills (nur Strategie-Teil) | [stand-werkzeuge](../werkzeuge/stand-werkzeuge.md) |

**Nicht übernommen:** Nate Herks Vergleich „7x günstiger als Seedance“ (Werbung mit Rabattcode).
Greg Isenbergs Grok-Bot-Video (gesponsert). Sabrinas neue Videos (wiederholen ContentSkills).
Sammlung awesome-claude-video-skills (nur Linkliste, beobachten). browser-use/video-use (braucht
kostenpflichtiges ElevenLabs, älter).

## 18.12.2026

| Nr. | Beitrag | Creator | Einordnung |
|---|---|---|---|
| Q7.12 | [OpenAEO](https://github.com/wespreadjam/openaeo), gefunden über [TikTok](https://www.tiktok.com/@gregisenberg/video/7720396964524805406) | Jam (Agentur), vorgestellt von Greg Isenberg | MIT, Methode und Zahlen aus rund 30 eigenen Audits (vor allem Software-Firmen); Agentur-Werbung, Inhalt aber frei |

**Übernommen:**

| Erkenntnis | Wohin |
|---|---|
| Audit der Sichtbarkeit in KI-Antworten (Kundenfragen, genannt/zitiert/empfohlen, eigene falsche Fakten zuerst, Drittseiten) | [marketing-mit-claude](../workflows/marketing-mit-claude.md) |
| Prüfpunkte Auffindbarkeit: Text statt Bild/JS, Crawler-Abruf, LocalBusiness-Schema, llms.txt nur optional | [qualitaetscheck](../workflows/qualitaetscheck.md) |
| OpenAEO | [stand-werkzeuge](../werkzeuge/stand-werkzeuge.md) |

**Nicht übernommen:** Sabrina Ramonov „turn this into a reel“ (wiederholt ContentSkills). Riley Brown
„GPT-6.3 Astra als Videoeditor“ (kein Claude-Bezug). Nate Herk „Anthropic's New Rules for 24/7 Agents“
(Agenten-Technik, nicht Editing oder Marketing). Greg Isenbergs Grok-Bot-Shorts.

## 19.12.2026

| Nr. | Beitrag | Creator | Einordnung |
|---|---|---|---|
| Q7.13 | [Claude + Metricool](https://www.tiktok.com/@benkimball.ai/video/7720860362551069983), [Metricool-Hilfe](https://help.metricool.com/en/article/how-to-connect-metricools-mcp-with-claude-0l84v/) | Ben Kimball | Einrichtung korrekt, Tarifangabe über die Herstellerhilfe geprüft; „warum nicht viral?“-Fragen kritisch gesehen |

**Übernommen:**

| Erkenntnis | Wohin |
|---|---|
| Metricool-MCP als Alternative zu CSV für organische Beiträge, mit denselben Prüfregeln | [marketing-mit-claude](../workflows/marketing-mit-claude.md) |
| Metricool MCP | [stand-werkzeuge](../werkzeuge/stand-werkzeuge.md) |

**Nicht übernommen:** „7 KI-Agenten für den ganzen YouTube-Kanal“ (Repo nur gegen Kommentar,
vollautomatisches Hochladen widerspricht „nichts ohne Freigabe“). „25 Claude Code plugins“ (Listicle).
Sabrina Ramonov (ContentSkills, Grok Bot). Greg Isenberg, Nate Herk, Riley Brown (n8n, GPT Live,
Grok Bot, Agenten-Listen): themenfremd.

## 21.12.2026

| Nr. | Beitrag | Creator | Einordnung |
|---|---|---|---|
| Q7.14 | [Remotion 5.0 License changes](https://www.remotion.dev/docs/license/5-0-changes), [Resellers](https://www.remotion.dev/docs/license/resellers) | Remotion (Hersteller) | Offizielle Lizenzseiten, Stand 19.12.2026; gefunden über die Websuche nach Remotion-Skills |

**Übernommen:**

| Erkenntnis | Wohin |
|---|---|
| Remotion-Zeile mit Lizenz 5.0 (Freelancer zählen mit, Nutzungsmeldung), HyperFrames für Kundenvideos bevorzugen | [stand-werkzeuge](../werkzeuge/stand-werkzeuge.md) |

**Nicht übernommen:** Weitere Instagram-Skills (bmacbuilds, sergebulaev, Upload-Post): gleiche Funktionen
wie der Instagram-Agent-Skill [Q7.8] bzw. automatisches Posten. HyperFrames: keine neue Version gefunden.

## 22.12.2026

| Nr. | Beitrag | Creator | Einordnung |
|---|---|---|---|
| Q7.15 | [Claude Projects: drei Aufgaben über Nacht](https://www.tiktok.com/@sabrina_ramonov/video/7721799273154727199) | Sabrina Ramonov | Funktion stimmt mit der Projekt-Beta überein; Tipp zur Projektanweisung brauchbar |
| Q7.16 | [Introducing Claude Opus 5.6 and Sonnet 5.6](https://www.anthropic.com/news/claude-opus-5-6), [Short](https://www.youtube.com/shorts/hSEQpCT99fA) | Anthropic | Offiziell, 21.12.2026 |

**Übernommen:**

| Erkenntnis | Wohin |
|---|---|
| Kundenkontext als Claude-Projekt mit Projektanweisung „keine Fakten ohne Quelle“, Recherchen parallel | [marketing-mit-claude](../workflows/marketing-mit-claude.md) |
| Opus 5.6 / Sonnet 5.6 in der Claude-Code-Zeile | [stand-werkzeuge](../werkzeuge/stand-werkzeuge.md) |

**Nicht übernommen:** Ben Kimball „4 Dinge im Creator-Profil für Markendeals“ (für Creator, nicht für
Handwerksbetriebe), „1 Million Tokens bei Usage-Limit“ und Rabattcode-Video (Werbung). Sabrina Ramonov
(ContentSkills, ChatGPT-Bewerbung). IndyDevDan (Modellvergleich mit RuneScape).

## 23.12.2026

| Nr. | Beitrag | Creator | Einordnung |
|---|---|---|---|
| Q7.17 | [5 Claude-Code-Effekte mit ContentSkills](https://www.tiktok.com/@sabrina_ramonov/video/7722232226024312078) | Sabrina Ramonov (Blotato) | Herstellerwerbung, Befehle aber konkret benannt; selbst noch nicht getestet |

**Übernommen:**

| Erkenntnis | Wohin |
|---|---|
| ContentSkills `/effects` mit benannten Looks, Eignung für Handwerkskunden | [stand-werkzeuge](../werkzeuge/stand-werkzeuge.md) |

**Nicht übernommen:** Captions-App (#ad, Werbung). Sabrina Ramonov „Cheat Code“ und „PIN-Diebstahl“
(themenfremd). Claude-Kanal: Gespräche ohne Editing- oder Marketing-Bezug.
