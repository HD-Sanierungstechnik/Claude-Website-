# Marketing mit Claude: Kundenordner und Monatsauswertung

Typ: Workflow · Quellen: [Q6], [Q7], [eigen] · Bewertung: **Empfohlen**

**Grundsatz:** Claude bereitet Daten und Entwürfe auf, der Mensch zieht die Schlüsse und entscheidet
[Q6.13][Q6.14].

## Ein Kontextordner pro Kunde [Q6.15]

Allgemeine Regeln und Skills liegen oben und gelten für alle. Der Ordner des Kunden enthält nur, was ihn
unterscheidet. Das spart Wiederholung, macht Texte passender und bleibt bei einem Werkzeugwechsel nutzbar.

| Inhalt | Beispiel |
|---|---|
| Angebot | Leistungen, Preise nur wenn freigegeben, was der Betrieb nicht macht |
| Zielgruppe | Wer ruft an, mit welcher Sorge, in welchen Worten |
| Einzugsgebiet | Orte, in denen wirklich gearbeitet wird |
| Tonfall | Drei bis fünf echte Texte oder Nachrichten des Kunden |
| Erlaubte Aussagen | Belegbare Zahlen, Zertifikate, echte Bewertungen |
| Freigegebenes Material | Fotos, Videos, Logo, mit Rechten und Einwilligungen |

**In Claude Projects [Q7.15]:** Der Kontextordner kann auch ein Claude-Projekt pro Kunde sein. Dateien
und Kennzahlen gehören in das Projekt, dazu eine Projektanweisung wie „Nenne keine Fakten ohne Quelle.“,
die dann für jeden neuen Thread gilt. Mehrere Recherchen (Branchenartikel, Wettbewerber, beste Kanäle)
laufen parallel als eigene Threads, auch über Nacht. Ergebnisse vor der Nutzung stichprobenartig an den
Quellen prüfen.

**Datenschutz [eigen]:** Interne Angaben und personenbezogene Daten nie in ein öffentliches Repository
legen. Kundenordner gehören in einen privaten Speicher.

## Monatsauswertung aus CSV-Dateien

Statt Claude mit dem Werbekonto zu verbinden, kleine Exporte hochladen. Ein Google-Ads-Spezialist arbeitet
damit lieber als mit der Direktverbindung [Q6.13], und es ist kein Zugriff auf das Konto nötig.

1. **Exportieren:** nur benötigte Spalten, gleicher Zeitraum wie im Vormonat, ohne Namen,
   Telefonnummern und E-Mail-Adressen [eigen].
2. **Summen abgleichen:** Claude nennt Gesamtkosten, Klicks und Anfragen. Ein Mensch vergleicht sie mit
   dem Werbekonto. Weichen sie ab, zuerst den Fehler suchen [eigen].
3. **Auswerten lassen:** Vergleiche, Auffälligkeiten, Diagramme. Im Auftrag ausdrücklich verlangen:
   keine Schlussfolgerungen, keine erfundenen Ursachen, Lücken nennen [Q6.13].
4. **Zu junge Anzeigen ausschließen:** Was weniger als 72 Stunden läuft, ist noch nicht bewertbar [Q6.14].
5. **Mensch deutet und entscheidet:** höchstens drei Maßnahmen für den nächsten Monat.
6. **Im nächsten Monat prüfen,** ob die Maßnahmen gewirkt haben.

**Organische Beiträge über Metricool [Q7.13]:** Für Instagram- und TikTok-Statistiken gibt es den
offiziellen MCP-Connector von Metricool (laut Hilfe auch im kostenlosen Metricool-Tarif, Plan-Grenzen
gelten weiter). Der Kunde verbindet sein Konto selbst. Gute Fragen: „Welche Beiträge der letzten 30 Tage
lagen über dem Median, und was haben sie gemeinsam?“. Schlechte Fragen: „Warum ging das nicht viral?“.
Sie laden zu erfundenen Ursachen ein. Es gelten dieselben Regeln wie oben: Zahlen gegen die App
prüfen, nur beschreiben, ein Mensch entscheidet. Geplant oder gepostet wird nur mit Freigabe.

Offene Fragen wie „Welche Anzeigen sind schlecht?“ führten im Praxisbericht zu falschen Antworten
[Q6.14]. Besser sind Zeitraum, Kennzahl und Mindestlaufzeit im Auftrag.

## Social-Media-Texte und Referenzen [Q7.8]

- **Referenzen richtig auswählen:** Erfolgreiche Beiträge einer Nische nach dem Vielfachen des
  **eigenen Medians** des jeweiligen Kontos ranken, nicht nach absoluten Aufrufen. So fallen kleine
  Betriebe mit echten Ausreißern auf, große Konten mit Durchschnittsware nicht.
- **Hook vor dem Dreh bewerten:** zu jedem Reel drei Hook-Varianten schreiben und bewerten lassen,
  erst dann drehen. Spart Drehzeit.
- **Die ersten Zeichen der Bildunterschrift tragen die Botschaft:** Im Feed ist nur der Anfang
  sichtbar (laut Quelle ca. 125 Zeichen, bei Instagram vor dem Einsatz prüfen). Nutzen und Ort gehören
  nach vorn, Hashtags nach hinten.
- **Tonfall aus echten Texten:** siehe Kundenordner oben. Typische KI-Formulierungen vor der Freigabe
  entfernen.
- **Nichts ohne Freigabe posten.** Claude schreibt Entwürfe, der Kunde gibt frei.

## Sichtbarkeit in KI-Antworten prüfen [Q7.12]

Immer mehr Kunden fragen ChatGPT, Claude oder Google-KI statt zu suchen („Wer saniert Wasserschäden
in [Ort]?“). Ablauf für ein Audit, kostenlos und ohne API-Schlüssel:

- **20 bis 30 Fragen in Kundensprache** sammeln, auch ohne Fachbegriffe („Keller nass, was tun?“).
  Fragen mit dem Firmennamen zählen nicht, entscheidend ist, ob der Betrieb ungefragt genannt wird.
- **Antworten mehrerer KIs** erfassen (Claude direkt, die übrigen per Einfügen) und unterscheiden:
  genannt, als Quelle zitiert, wirklich empfohlen. Wer stattdessen genannt wird und warum, notieren.
- **Zuerst falsche Fakten beheben:** Laut Quelle stammen Fehler in KI-Antworten meist von den eigenen
  Seiten (alte Preise, doppelte Angaben, überzogene Zertifikate).
- **Drittseiten entscheiden mit:** Verzeichnisse, Bewertungsportale und Listen, die die KI zitiert,
  prüfen und den Eintrag dort pflegen.
- **Seiten für leere Fragen:** Wo die KI niemanden nennt, eine ehrliche Antwortseite schreiben.

Einschränkung: Die Zahlen der Quelle stammen aus rund 30 Audits einer Agentur, vor allem bei
Software-Firmen. Für Handwerksbetriebe ist das nicht belegt, der Ablauf passt trotzdem. Website-Prüfpunkte
dazu stehen im [Qualitätscheck](qualitaetscheck.md).
