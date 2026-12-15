# Art Direction statt KI-Look

Typ: Prinzip · Quellen: [Q1], [Q2], [Q7], [eigen]

## Woran man KI-Websites erkennt [Q2][eigen]

„Alle gleichen Formate, gleichen Schriften, gleichen Verläufe“ [Q2]. Konkret:
- Zentrierter Hero mit Headline, Untertitel und zwei Buttons, darunter drei Karten mit Icons.
- Lila-blaue Verläufe, Glas-Karten ohne Grund, Emoji- oder Standard-Icon-Sets.
- Inter/Standard-Sans überall, gleiche Rundungen, gleiche Schatten.
- Generische Floskeln: „innovativ“, „maßgeschneidert“, „Ihr Partner für …“, „Wir bringen Ihr … aufs nächste Level“.
- KI-Bilder mit Plastikhaut, verzerrten Händen, unlesbarem Text, übersättigten Farben.
- Animationen, die überall gleich sind (alles fadet von unten rein).

## Was stattdessen [eigen][Q1][Q2]

1. **Konzept vor Code.** Zuerst eine Gestaltungsidee mit Begründung (Zielgruppe, Gefühl, Bildsprache),
   dann bauen. Bei größeren Projekten 2 bis 3 deutlich verschiedene Richtungen vorschlagen.
2. **Eine Leitidee pro Projekt**, aus dem Inhalt abgeleitet: z. B. Ebenen-Szene [Q1], interaktives
   Produkt im Hero [Q2], Vorher/Nachher bei Sanierung. Die Leitidee zieht sich durch die ganze Seite.
3. **Eigene Tokens je Projekt:** Farben, Schriftpaar, Abstands-Rhythmus, Radius, Bewegungstempo.
4. **Farbwelt aus echtem Bildmaterial ableiten** (Foto, Logo, Fahrzeug, Material) statt aus Trendpaletten [Q2].
5. **Ein Akzent, konsequent:** Eine Akzentfarbe nur für Handlungen (CTA, Bedienelemente) [Q2].
6. **Zurückhaltung:** „Wenn man zu viel macht, wirkt es weniger edel“ [Q2]. Dezent schlägt laut [Q1].
7. **Echte Inhalte zuerst:** Fotos, Projekte, Menschen. KI verbessert, ersetzt aber nicht [Q1].

## Komponenten-Bibliotheken und fertige Prompts [Q2]

Bewertung: **Mit Bedingungen.** Bibliotheken wie 21st.dev oder Prompt-Sammlungen wie motionsites.ai
liefern fertige Sektionen und Effekte. Genau das ist eine Hauptursache für austauschbare Seiten.
- Nutzen als **Inspiration und technische Vorlage** (wie ist ein Effekt gebaut?), nicht als fertige Optik.
- Übernommenen Code immer auf die Projekt-Tokens umbauen (Farben, Schrift, Tempo) und auf das Wesentliche kürzen.
- Lizenz jeder Komponente prüfen (siehe [stand-werkzeuge.md](../werkzeuge/stand-werkzeuge.md)).
- Keine Abhängigkeitslawine: Kein ganzes UI-Framework für einen einzelnen Effekt.

## Was richtig ist, nicht was trendy ist [Q5.6]

Jede Gestaltungsentscheidung (Bildstil, Farbe, Schrift, Komposition) wird aus Marke und Thema
abgeleitet: Produkt → saubere Studiofotos; verspielte Marke → Illustration; Abenteuer → Reportage-
Fotografie. Bewegung ebenso: die Marke als Person denken (siehe [motion-grundlagen](../techniken/motion-grundlagen.md)).

## Feste „Website-Skills“ von Dritten [Q3]

Bewertung: **Verworfen** als Ersatz für Art Direction. Ein Skill, der jede Seite nach demselben Muster
baut (z. B. immer Scroll-Film im Hero), erzeugt einen neuen Einheits-Look. Übernommen werden nur
die Prinzipien (Interview, Recherche, Freigabestufen), dokumentiert in dieser Datenbank.

## Design-Skills für Claude [Q2]

Bewertung: **Mit Bedingungen.** Design-Skills (z. B. Anthropics `frontend-design`) helfen gegen
generische Standardentscheidungen. Sie ersetzen keine Art Direction: Die Leitidee und die Tokens
kommen aus dem Projekt, nicht aus dem Skill. Skills von Dritten vor der Installation lesen
(siehe [stand-werkzeuge.md](../werkzeuge/stand-werkzeuge.md)).

## Animierte Werbemittel: Video, keine Folien [Q7.5]

Bei Spots, Openern und Erklärvideos entsteht der KI-Look vor allem durch Folien: ein Abschnitt pro Idee,
Titel, Foto, Überblendung. Stattdessen gelten diese Regeln:
- **Eine durchgehende Welt** statt einzelner Folien. Szenen gehen ineinander über.
- **Die Kamera bewegt sich wirklich** (Fahrt, Zoom, Schwenk), statt dass Elemente nur ein- und ausblenden.
- **Ein Motiv bleibt** über mehrere Szenen sichtbar und trägt die Geschichte, zum Beispiel das Bad
  vom Rohbau bis zur Fertigstellung.
- **Text lebt in der Szene**, statt als Titel über dem Bild zu stehen.
- **Der Look kommt aus der Marke**, also aus Farben, Schrift und echten Fotos des Kunden. Vorlagen und
  Referenzen liefern nur die Technik.
