# Projektablauf: Vom Briefing bis zum Go-live

Typ: Workflow · Quellen: [Q1], [Q2], [eigen]

Grundsatz aus [Q2]: **in Durchgängen bauen**, nicht alles in einem Schritt. Jeder Durchgang hat
ein klares Ziel, danach wird geprüft. Das hält die Kontrolle und macht Fehler früh sichtbar.

| # | Durchgang | Inhalt | Quelle |
|---|---|---|---|
| 1 | **Ziel und Strategie** | Ein Hauptziel (CTA), Zielgruppe, Gefühl, Erfolgsmessung festlegen | [Q2] |
| 2 | **Material sammeln** | Echte Fotos/Videos, Logo, Texte, Bildliste mit Beschreibungen, 2 bis 3 Referenzen (was genau gefällt daran?) | [Q1][Q2] |
| 3 | **Briefing → Projektanforderung (PRD)** | Aus der freien Beschreibung ein strukturiertes Dokument erzeugen: Ziel, Abschnitte, Inhalte, Bilder, Stil, Technik. Daraus der erste Bau-Prompt | [Q2] |
| 4 | **Art Direction** | Leitidee, Tokens, ggf. 2 bis 3 Richtungen zur Wahl. Freigabe durch Kunde | [Q1][eigen] |
| 5 | **Gerüst** | Neue, saubere Sitzung mit dem Bau-Prompt. Grundstruktur aller Abschnitte | [Q2] |
| 6 | **Inhalt und Abschnitte** | Bilder, recherchierte Texte, Einblendungen je Abschnitt | [Q2] |
| 7 | **Schlüsselszene** | Hero (Ebenen, Interaktion oder Video). Erst Funktion, dann Design | [Q1][Q2] |
| 8 | **Designsystem-Durchgang** | Einheitlichkeit über alle Abschnitte, Tokens nachschärfen | [Q2] |
| 9 | **Kritik-Durchgang** | Eigene Bewertung (ggf. zweiter Agent): Was gefällt, was nicht? Die drei Leitfragen. Schwächste Stelle verbessern | [Q2][eigen] |
| 10 | **Detail-Durchgang** | Kleine Korrekturen an Positionen, CTAs, Texten | [Q2] |
| 11 | **Mobile, Fehler, Performance** | Eigener Durchgang, siehe [responsive-und-performance.md](../techniken/responsive-und-performance.md) | [Q2] |
| 12 | **Qualitätscheck** | [qualitaetscheck.md](qualitaetscheck.md) | [eigen] |
| 13 | **Go-live** | [deployment-und-formulare.md](deployment-und-formulare.md) | [Q2] |

## Arbeitsweise mit Claude

- **Neue Sitzung für den Bau** [Q2]: Planung und Bau trennen, damit der Bau-Kontext sauber ist.
  Der Bau-Prompt verweist auf diese Wissensdatenbank.
- **Fehlende Inhalte melden statt erfinden** [Q2]: Claude soll ausdrücklich sagen, was fehlt
  (z. B. „keine Innenraumbilder vorhanden“), statt Platzhalter als echt auszugeben.
- **Klar begrenzte Änderungen** [Q2]: „Nur den Hero ersetzen, den nächsten Abschnitt nicht anfassen.“
  „Das sind reine Designänderungen, alles andere bleibt gleich.“ Solche Grenzen in jede Änderungsanweisung.
- **Konkret beschreiben, was übernommen werden soll** [Q2]: „Von diesem Bild nur das Blau, das Lila
  und die Lichter hinter dem Auto.“
- **Höchste Denkstufe für Bau und Design** [Q2]: Für anspruchsvolle Gestaltung lohnt die stärkste
  verfügbare Modell- und Denkeinstellung; für Kleinigkeiten nicht nötig.
- **Rechte-Modus** [Q2]: Das Video empfiehlt automatische Freigaben. Für unsere Arbeit gilt:
  Automatik ist ok für Code-Änderungen im Projektordner; Veröffentlichung, Domain, Zahlungen und
  Kundendaten immer bewusst freigeben [eigen].
