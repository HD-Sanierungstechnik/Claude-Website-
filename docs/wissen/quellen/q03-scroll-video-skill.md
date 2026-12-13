# Q3: „10.000-$-Website“ mit Scroll-Video und Claude-Skill

Art: YouTube-Transkript (englisch), ca. 25 min · Eingearbeitet: 09.12.2026

Beispiele im Video: Café (Espresso fließt beim Scrollen in die Tasse), Parfüm (Tropfen wird Flakon),
Tech-Firma (Flug durch Lichtfeld), Jeans (Naht wird beim Scrollen genäht), Portfolio mit eigenem Gesicht.

## Kernaussagen

1. Die Seite bewegt sich mit dem Scrollen und erzählt eine Geschichte; Herzstück ist ein Hero-Video,
   das im Takt des Scrollens abläuft.
2. Ein selbst gebauter Claude-Skill führt durch das Projekt: Er recherchiert Nische und Kunden,
   schreibt Texte und baut die Seite „um das, was Menschen kaufen lässt“.
3. Der Skill **interviewt** zuerst: neue Idee oder bestehendes Geschäft (mit/ohne Fotos), Stimmung
   (warm/handwerklich, dunkel/dramatisch, hell/verspielt, klar/minimal), Referenzen, vorhandenes
   Material (Logo, Produktfotos), Scroll-Szene (mehrere Ideen mit Empfehlung), Markenname.
4. Ablauf der Medien: Startbild erzeugen → freigeben → Video daraus (Bild-zu-Video, im Video Seedance
   über Higgsfield) → freigeben (mit Kostenangabe je Neu-Generierung) → weitere Bilder für Abschnitte → freigeben.
5. Bauzeit 20 Minuten bis über eine Stunde.
6. Prüfen im **echten Browser**, nicht im Vorschaufenster; einmal komplett durchscrollen und **alle**
   Änderungswünsche notieren, dann gesammelt (auch per Sprache) übergeben, plus „finaler Qualitätsdurchgang“.
7. Interaktives Element passend zum Produkt (Kaffee selbst „ziehen“).
8. Mobile nach dem Go-live nochmals prüfen.
9. Deployment und spätere Updates über einen Hosting-Connector direkt aus Claude.
10. Modellwahl: stärkstes Modell, höchste Denkstufe.

## Kritische Bewertung

| Aussage | Bewertung | Begründung |
|---|---|---|
| Scroll-gesteuertes Hero-Video aus dem Produkt abgeleitet | Empfohlen | Starke, selbst gesteuerte Verwandlung; siehe [scroll-video-und-bildsequenz](../techniken/scroll-video-und-bildsequenz.md) |
| Interview vor dem Bau, mit Optionen und Empfehlung | Empfohlen | Bessere Briefings, weniger Schleifen; in [projektablauf](../workflows/projektablauf.md) übernommen |
| Startbild vor Video freigeben, Kosten je Generierung nennen | Empfohlen | Spart Geld, hält Kontrolle |
| Review im Browser, Änderungen gesammelt übergeben | Empfohlen | Weniger Hin und Her, nichts geht verloren |
| Technik „Video an Scroll koppeln“ ohne Details | Präzisiert | Video-Scrubbing ruckelt oft; Bildsequenz auf Canvas ist robuster |
| „Alles von KI erzeugen, auch ohne echtes Geschäft“ | Mit Bedingungen | Ok für Konzept, Pitch, Moodboard. Für echte Kunden zeigt die Seite echte Produkte, Orte und Menschen |
| „Ein Skill ersetzt die Agentur für jede Branche“ | Kritisch | Ein fester Skill erzeugt wieder einen Einheits-Look (alle Seiten mit Scroll-Film). Art Direction bleibt pro Projekt nötig |
| „Lädt schnell, funktioniert mobil“ | Ungeprüft | Behauptung im Video; bei uns mit Lighthouse und Gerätetests belegen |
| Modell „Fable“ nur in teurerem Plan, „Opus“ im günstigeren | Datiert | Verkaufsargument, Stand Video; Modellwahl je Aufgabe, siehe [stand-werkzeuge](../werkzeuge/stand-werkzeuge.md) |
| Skill als Download aus fremdem Google-Drive-Link | Verworfen | Ungeprüfte Fremdanweisungen; wir haben eigene Wissensbasis |
| Automatisches Live-Deployment jeder Änderung | Mit Bedingungen | Erst Vorschau/Freigabe, dann live |
| Higgsfield-Angebotslink, Hostinger-Werbung, Rabattcode, Tarif-Empfehlungen, Hosting-KI-Assistent | Ignoriert | Werbung/Affiliate |

## Eingearbeitet in

[scroll-video-und-bildsequenz](../techniken/scroll-video-und-bildsequenz.md) · [projektablauf](../workflows/projektablauf.md) ·
[interaktive-hero-und-3d](../techniken/interaktive-hero-und-3d.md) · [bild-und-video](../techniken/bild-und-video.md) ·
[vertrauen-recht-ethik](../prinzipien/vertrauen-recht-ethik.md) · [art-direction-gegen-ki-look](../prinzipien/art-direction-gegen-ki-look.md) ·
[deployment-und-formulare](../workflows/deployment-und-formulare.md) · [stand-werkzeuge](../werkzeuge/stand-werkzeuge.md) ·
[sanierung-und-handwerk](../branchen/sanierung-und-handwerk.md)
