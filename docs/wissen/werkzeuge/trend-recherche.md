# Trend-Recherche mit Claude („Claude scrollt für dich“)

**Quelle:** TikTok von benkimball.ai (Dezember 2026), das den Open-Source-Skill `doomscroll` aus [superdesigndev/treg](https://github.com/superdesigndev/treg) zeigt. Unser Skill `.claude/skills/trend-recherche` folgt demselben Ablauf, ist aber auf deutsche Kundennischen und Kurzvideo-Ideen zugeschnitten.

## Was es bringt

Statt selbst durch TikTok, Instagram, YouTube, X und Reddit zu scrollen, sagst du Claude ein Thema. Claude sucht die meistgeteilten Posts der letzten 24 Stunden, fasst sie zu Geschichten zusammen und schlägt drei drehbare Reels mit Hook vor, jeweils mit Beleg-Link. Ein zweiter Lauf zeigt nur, was neu ist.

## Was Treg ist

Treg ist ein Vermittler für Agenten-Werkzeuge: ein Konto, über das Claude Tausende Plattform-APIs aufrufen kann, ohne dass wir für jede Plattform einen eigenen Schlüssel brauchen. Abgerechnet wird pro Aufruf zum Anbieterpreis; laut treg.to gibt es 1 US-Dollar Startguthaben. Ein Trend-Check braucht 15 bis 30 Aufrufe und kostet Cent-Beträge. Die Plattform-Schlüssel liegen bei Treg, nicht auf unseren Rechnern. Die CLI sendet anonyme Nutzungsdaten; abschalten mit `TREG_TELEMETRY=0`.

**Prüfen, bevor du Kundendaten hineingibst:** Treg ist ein junges Drittanbieter-Projekt. Für Trend-Recherche zu öffentlichen Posts ist das unkritisch; lade keine eigenen API-Schlüssel oder `.env`-Dateien hoch (`treg upload` meiden).

## Einrichten (einmalig, auf deinem Mac)

Die Anmeldung machst du selbst, Claude fragt nie nach Zugangsdaten.

1. Claude Code im Ordner dieses Repositorys öffnen.
2. Treg-Plugin hinzufügen:
   ```
   /plugin marketplace add superdesigndev/treg
   /plugin install treg@treg
   ```
3. `/mcp` eingeben, **treg** wählen und im Browser mit GitHub oder Google anmelden.
4. Testen: „Trend-Check Badsanierung“ eingeben. Claude nutzt dann automatisch den Skill `trend-recherche`.

Alternativ für claude.ai und die Claude-App: Treg als eigenen Connector mit der Adresse `https://treg.to/mcp/` hinzufügen und dort anmelden.

## Tägliche Routine

Wie im Video: einmal am Tag automatisch laufen lassen, z. B. werktags um 7 Uhr. In der Claude-App bzw. Claude Code eine geplante Aufgabe anlegen mit dem Auftrag:

> Mach einen Trend-Check für alle Nischen aus docs/wissen/werkzeuge/trend-themen.md für die letzten 24 Stunden und speichere die Berichte in docs/trends/.

Dank der „schon gesehen“-Datei (`~/.trend-recherche/<thema>.json`) enthält jeder Bericht nur Neues. Läuft die Aufgabe in der Cloud statt auf dem Mac, braucht die Umgebung einen Treg-Zugang; den richtest du selbst in den Umgebungseinstellungen ein.

## Einordnung

- **Stärke:** schneller, plattformübergreifender Überblick mit Zahlen statt Bauchgefühl. Gut für Hook-Ideen und Formate, die gerade funktionieren.
- **Grenze:** Viralität ist nicht gleich Kaufabsicht. Für lokale Handwerkskunden zählen Vertrauen und Nähe mehr als internationale Trends; die Reel-Ideen deshalb immer auf den echten Kunden und seine Region übertragen.
- **Nicht doppelt:** Remotion (Ordner `videos/`) baut die Videos, dieser Skill liefert die Ideen dafür.
