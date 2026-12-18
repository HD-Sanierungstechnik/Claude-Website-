# Videoschnitt mit Claude Code

Typ: Workflow · Quellen: [Q6], [Q7], [eigen] · Bewertung: **Empfohlen**

Ergänzt [werbung-und-kurzvideo.md](werbung-und-kurzvideo.md) (was ein gutes Kurzvideo ausmacht) um den
Ablauf beim Schneiden.

**Wann:** kurze Videos mit sprechender Person, Reels, Anzeigen. **Wann nicht:** Schnitt nach Gefühl
oder Musik, genaue Farbstimmung. Das macht ein Mensch besser [Q6.4][Q6.5].

## Grundsatz: Schnitt und Grafik trennen

Nicht alles in einem Auftrag verlangen. Erst entsteht ein sauberer Schnitt der echten Aufnahme, danach
kommen kurze Grafik-Clips (3 bis 8 Sekunden) darüber [Q6.1]. Ergebnisse aus einem einzigen Auftrag
waren im Vergleichstest deutlich schwächer.

## Ablauf in sieben Schritten

1. **Kurzes Skript drehen**, statt langes Material zu kürzen [Q6.1]. Versprecher einfach noch einmal
   sprechen, der letzte Versuch zählt [Q6.6].
2. **Transkript mit Zeitstempel pro Wort** erstellen (Whisper, lokal). Zusätzlich die Tonkurve prüfen,
   damit kein Wort angeschnitten wird [Q6.2].
3. **Rohschnitt** (ffmpeg). → **Freigabe 1:** Ein Mensch hört ihn ganz an.
4. **Stil festlegen:** 2 bis 3 Referenz-Reels (eigene oder solche, die dem Kunden gefallen) mitgeben.
   Claude leitet daraus Farbstimmung, Schriften, Untertitel-Stil und Tempo ab [Q7.1]. Nur Stil und
   Technik übernehmen, keine fremden Inhalte.
   **Schnittplan oder Bildübersicht** zeigen: Was ist wann zu sehen, welcher Text steht wo [Q6.1][Q6.7]?
   Änderungen am Plan kosten Sekunden, am fertigen Video viel Zeit.
5. **Grafiken, Untertitel und Musik** ergänzen. → **Freigabe 2:** Vorschau in niedriger Auflösung
   freigeben, erst dann in voller Qualität ausgeben [Q6.6].
6. **Zweiter Agent mit frischem Kontext** prüft gegen Skript, Plan und die Liste unten [Q6.6].
7. **Korrekturen als Regel festhalten**, damit das nächste Video weniger Runden braucht [Q6.2].

Beim ersten Entwurf 60 bis 70 % Reife einplanen [Q6.7], nicht das fertige Video.

## Prüfliste

- [ ] Komplett mit Ton angehört. **Claude hört den Ton nicht**, es liest nur Transkript und Einzelbilder
- [ ] Kein Wort angeschnitten, keine doppelten Sätze, keine Sprünge im Raumton
- [ ] Untertitel stimmen mit dem Gesagten überein, Namen und Fachwörter von Hand geprüft
- [ ] Kein Text über dem Gesicht oder unter den Bedienelementen der App. Richtwerte für 1080×1920:
  obere 220 px frei, Gesicht und wichtiger Text über y 1500, darunter liegen bei Instagram die
  Bedienelemente [Q7.4]. Mit einem Kontaktbogen (Einzelbilder mit eingezeichneten Zonen) prüfen
- [ ] Sprechpausen gestrafft: Richtwert Pausen über etwa 0,3 s raus, bei ruhigen Marken mehr Luft lassen; Tempo höchstens leicht anheben und nur, wenn die Stimme natürlich bleibt [Q7.10]
- [ ] Lautstärke etwa −14 LUFS (verbreiteter Richtwert [Q6], vor Auftragsarbeit prüfen)
- [ ] Export in H.264 und AAC, damit die Datei überall läuft [eigen]
- [ ] Nur eigenes oder lizenziertes Bild- und Tonmaterial. Fremde Videos dienen nur der Analyse [eigen]
- [ ] Originaldateien unverändert

## Werkzeuge

ffmpeg und Whisper für den Rohschnitt, HyperFrames für Grafiken. Stand, Kosten und Bewertung stehen in
[stand-werkzeuge.md](../werkzeuge/stand-werkzeuge.md).

## Erster Praxistest (offen)

Vorher und Nachher mit sprechender Person, 30 bis 60 Sekunden, Hochformat. Messen: Arbeitszeit, Zahl der
Korrekturen, hörbare Schnittfehler. Danach diesen Ablauf anpassen.
