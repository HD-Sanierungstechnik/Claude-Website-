# Projektablauf: Vom Briefing bis zum Go-live

Typ: Workflow · Quellen: [Q1], [Q2], [Q3], [eigen]

Grundsatz aus [Q2]: **in Durchgängen bauen**, nicht alles in einem Schritt. Jeder Durchgang hat
ein klares Ziel, danach wird geprüft. Das hält die Kontrolle und macht Fehler früh sichtbar.

| # | Durchgang | Inhalt | Quelle |
|---|---|---|---|
| 1 | **Ziel und Strategie** | Ein Hauptziel (CTA), Zielgruppe, Gefühl, Erfolgsmessung festlegen. Nische und echte Kunden recherchieren | [Q2][Q3] |
| 2 | **Material sammeln** | Echte Fotos/Videos, Logo, Texte, Bildliste mit Beschreibungen, 2 bis 3 Referenzen (was genau gefällt daran?) | [Q1][Q2] |
| 3 | **Interview + Briefing → Projektanforderung (PRD)** | Aus der freien Beschreibung ein strukturiertes Dokument erzeugen: Ziel, Abschnitte, Inhalte, Bilder, Stil, Technik. Daraus der erste Bau-Prompt. Vorher Interview (siehe unten) | [Q2][Q3] |
| 4 | **Art Direction** | Leitidee, Tokens, ggf. 2 bis 3 Richtungen zur Wahl. Freigabe durch Kunde | [Q1][eigen] |
| 5 | **Gerüst** | Neue, saubere Sitzung mit dem Bau-Prompt. Grundstruktur aller Abschnitte | [Q2] |
| 6 | **Inhalt und Abschnitte** | Bilder, recherchierte Texte, Einblendungen je Abschnitt | [Q2] |
| 7 | **Schlüsselszene** | Hero (Ebenen, Interaktion oder Scroll-Film). Medien stufenweise freigeben: Startbild → Video → weitere Bilder. Erst Funktion, dann Design | [Q1][Q2][Q3] |
| 8 | **Designsystem-Durchgang** | Einheitlichkeit über alle Abschnitte, Tokens nachschärfen | [Q2] |
| 9 | **Kritik-Durchgang** | Eigene Bewertung (ggf. zweiter Agent): Was gefällt, was nicht? Die drei Leitfragen. Schwächste Stelle verbessern | [Q2][eigen] |
| 10 | **Review + Detail-Durchgang** | Im echten Browser (nicht im Vorschaufenster) komplett durchscrollen, alle Wünsche notieren, gesammelt übergeben | [Q2][Q3] |
| 11 | **Mobile, Fehler, Performance** | Eigener Durchgang, siehe [responsive-und-performance.md](../techniken/responsive-und-performance.md) | [Q2] |
| 12 | **Qualitätscheck** | [qualitaetscheck.md](qualitaetscheck.md) | [eigen] |
| 13 | **Go-live** | [deployment-und-formulare.md](deployment-und-formulare.md) | [Q2] |

## Interview vor dem Bau [Q3]

Vor dem ersten Prompt diese Fragen klären, jeweils mit 3 bis 4 Antwortoptionen und einer Empfehlung:

1. Ausgangslage: neues Vorhaben, bestehendes Geschäft mit Fotos, oder ohne Fotos?
2. Ziel: Welche eine Handlung soll der Besucher ausführen?
3. Zielgruppe: Wer genau, welche Sorgen, welche Sprache?
4. Stimmung: z. B. warm/handwerklich, dunkel/dramatisch, hell/verspielt, klar/minimal.
5. Referenzen: Seiten oder Bilder, und was genau daran gefällt.
6. Vorhandenes Material: Logo, Fotos, Videos, Texte, Bewertungen, Zertifikate.
7. Schlüsselszene: 2 bis 3 Ideen, aus dem Produkt abgeleitet, mit Empfehlung.
8. Name, Tonalität, Pflichtinhalte (Impressum, Kontaktwege).

## Arbeitsweise mit Claude

- **Neue Sitzung für den Bau** [Q2]: Planung und Bau trennen, damit der Bau-Kontext sauber ist.
  Der Bau-Prompt verweist auf diese Wissensdatenbank.
- **Fehlende Inhalte melden statt erfinden** [Q2]: Claude soll ausdrücklich sagen, was fehlt
  (z. B. „keine Innenraumbilder vorhanden“), statt Platzhalter als echt auszugeben.
- **Klar begrenzte Änderungen** [Q2]: „Nur den Hero ersetzen, den nächsten Abschnitt nicht anfassen.“
  „Das sind reine Designänderungen, alles andere bleibt gleich.“ Solche Grenzen in jede Änderungsanweisung.
- **Konkret beschreiben, was übernommen werden soll** [Q2]: „Von diesem Bild nur das Blau, das Lila
  und die Lichter hinter dem Auto.“
- **Kosten transparent** [Q3]: Vor jeder kostenpflichtigen Bild-/Video-Generierung Kosten nennen und Freigabe holen.
- **Höchste Denkstufe für Bau und Design** [Q2][Q3]: Für anspruchsvolle Gestaltung lohnt die stärkste
  verfügbare Modell- und Denkeinstellung; für Kleinigkeiten nicht nötig.
- **Rechte-Modus** [Q2]: Das Video empfiehlt automatische Freigaben. Für unsere Arbeit gilt:
  Automatik ist ok für Code-Änderungen im Projektordner; Veröffentlichung, Domain, Zahlungen und
  Kundendaten immer bewusst freigeben [eigen].
