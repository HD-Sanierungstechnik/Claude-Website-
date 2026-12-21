# Kfz-Werkstatt Thomas Kern · Konzept v2 „Halle im Morgenlicht“

> **v3 (Mehrseiter):** Aus dem Einseiter sind fünf Seiten mit eigener Dramaturgie geworden (Start, Leistungen,
> HU & AU, Werkstatt, Kontakt), dazu ein Videosystem (`src/data/medien.ts`, `npm run video`) und
> Seitenübergänge. Bedienung und Seitenübersicht: README.md. Das Gestaltungssystem unten gilt unverändert.

Stand: 9. Dezember 2026 · Ersetzt die erste Fassung („Werkstattauftrag“). Grundlage: VIDEO 2 des Nutzers
(Bildschirmaufnahme einer Immobilien-Website „FIND“), ausgewertet über Standbilder (2 pro Sekunde).

## 1 · Analyse VIDEO 2 (was dort gestalterisch passiert)

| Thema | Beobachtung in VIDEO 2 | Prinzip dahinter |
|---|---|---|
| Hero | Vollflächiges Foto (Himmel, Gebäude), Headline mittig, kleine Unterzeile, schwarzer Pillen-Button | Ein Bild, ein Satz, eine Handlung |
| Scroll-Szene | Beim Scrollen verschwindet die Headline, das Gebäude wächst, Wolken liegen als Ebene davor, dann erscheint eine riesige Wortmarke, **in deren Buchstaben ein Foto sitzt** | Marke als Bild, Ebenen, Kamera-Bewegung statt Fade |
| Übergang | Wolken lösen sich in Weiß auf, danach heller Abschnitt | Abschnitte gehen ineinander über, kein harter Schnitt |
| Typografie | Eine neutrale Grotesk, mittleres Gewicht, eng gesetzt; riesige Einzelwörter („Buy“, „Sell“, „Rent“) neben winzigem Fließtext; zweifarbige Headlines (schwarz + grau: „Real Estate, *Rewired.*“) | Extreme Größenkontraste, Headlines als Bild |
| Text-Animation | Absätze färben sich Wort für Wort beim Scrollen von Grau zu Schwarz | Lesen wird zur Bewegung |
| Bildformen | Große Pfeil-/Chevron-Formen als Bildmasken, die nacheinander einfahren | Bild bekommt Form und Richtung (Fortschritt) |
| Layout | Asymmetrisch: Label links klein, Text rechts groß; kleines Hochformat neben großem Querformat; Sticky-Liste mit Schritten | Editorial statt Kartenraster |
| Dunkler Teil | Schwarzer Abschnitt mit riesiger Liste, Pfeil je Zeile, **Foto erscheint als Streifen hinter der Zeile** | Hover belohnt, ohne zu überladen |
| Wechsel | Hell, dunkel, hell, dunkel, ein abschließendes Vollbild mit Satz und Button, dunkler Footer | Rhythmus durch Kontrast |
| Farbe | Fast nur Schwarz, Weiß, Grau; Farbe kommt aus den Fotos | Bilder tragen die Stimmung |

VIDEO 1 zeigt die Oberfläche des Website-Studios (Cremeweiß, Serif, Rostrot) und wird bewusst nicht fortgeführt.

## 2 · Übertragung auf die Werkstatt

**Leitidee: die Halle im Morgenlicht.** Wo VIDEO 2 Himmel und Wolken hat, hat die Werkstatt Nebel,
Gegenlicht durch hohe Fenster und die orange Handlampe unter dem Auto. Alle Bilder und Videos stammen
aus **einer** Foto- und Videoserie (eine Halle, ein Licht, dieselben Autos), damit die Bildsprache durchgehend
gleich ist. Kühles Blaugrau, eine warme Lichtquelle.

| VIDEO 2 | Kern-Website |
|---|---|
| Hero-Foto mit Gebäude | Video: Halle im Gegenlicht, Auto auf der Hebebühne, Mechaniker mit Handlampe |
| Wortmarke FIND mit Foto | Wortmarke **KERN** mit Werkstattfoto in den Buchstaben, Video blendet dahinter ab |
| Wolken → Weiß | Nebel → helles Nebelweiß |
| „This isn't just about real estate.“ Wort für Wort | „Freie Werkstatt in Kleinabenberg …“ Wort für Wort |
| Chevrons mit Bildern | Vier Pfeile mit Bildern: Anrufen › Termin › Reparatur › Abholen |
| „Real Estate, Rewired.“ zweifarbig | „Was hat *Ihr Auto?*“, „Freitag ist *Prüftag.*“ |
| Buy / Sell / Rent mit Bildstreifen | Wartung / Bremsen / Reifen / Diagnose / Karosserie / Nachrüsten, Bild oder Video hinter der Zeile |
| Abschluss-Vollbild | Video am Fenster: „Quietscht's? Leuchtet's? *Rufen Sie an.*“ + Auftragszettel |
| Footer | Dunkel, Kontakt, riesige Wortmarke |

## 3 · Techniken aus der Wissensdatenbank, die sichtbar umgesetzt sind

- **Ebenen und Tiefe** (`techniken/ebenen-und-parallax.md`): Hero-Szene mit Video-Ebene, Verlaufsebene, Text-Ebene und Wortmarke; Parallax nur dezent.
- **Zoom in die Szene, Szenenwechsel** (`techniken/scroll-animationen.md`): Video skaliert beim Scrollen, Farbwelt wechselt von Nacht zu Nebelweiß.
- **Bild-Einblendung mit Eigenbewegung** [Q2]: breites Bild öffnet sich beim Scrollen (Clip-Maske), Pfeilbilder fahren gestaffelt ein.
- **Sticky-Szene**: „Was hat Ihr Auto?“ bleibt links stehen, rechts wechselt der Inhalt.
- **Text-Einblendung zeilenweise**: Headlines steigen aus einer Maske, Absatz färbt sich Wort für Wort.
- **Mikrointeraktionen** (`techniken/mikrointeraktionen.md`): Bildstreifen hinter Leistungszeilen, Pfeil fährt mit, Buttons reagieren; auf Touch erscheinen die Bilder, sobald die Zeile in der Bildschirmmitte ist.
- **Bild-Storyboard und Konsistenz** (`techniken/bild-und-video.md`): eine Serie, Reihenfolge erzählt den Weg vom Problem zum fertigen Auto.
- **Performance und Barrierefreiheit**: nur `transform`, `opacity`, `clip-path`; `prefers-reduced-motion` schaltet Szenen ab; Inhalte ohne JavaScript lesbar; Videos stumm, mit Poster, Hochformat-Version fürs Handy.

## 4 · Tokens

| | Wert |
|---|---|
| Nacht | `#0b0d0e` |
| Nebelweiß | `#eef1f0` |
| Nebel | `#9fb0b1` (zweite Headline-Farbe, Labels) |
| Lampe | `#ff8a3d` (nur kleine Lichtpunkte: Status, aktive Zeile) |
| Display/Text | Archivo, Gewicht 500, eng gesetzt; riesige Einzelwörter schmal (wdth 75) |
| Akzentschrift | Instrument Serif kursiv, nur für die zweite Hälfte zweifarbiger Headlines |
| Buttons | Pillenform: hell auf dunkel, dunkel auf hell |

## 5 · Bilder und Videos

Quelle: eine zusammenhängende Serie von Pexels (Pexels-Lizenz, kostenlos, kommerziell nutzbar).
Geprüft auf fremde Marken: Bilder mit lesbaren Logos (Dickies, Castrol, Mopar u. a.) und eine Flagge wurden
aussortiert oder beschnitten. Die abgebildete Person ist ein Fotomodell, **nicht Thomas Kern**; auf der Seite
steht deshalb „Symbolbilder“. Sobald echte Fotos der Werkstatt da sind, werden sie in dieselben Rahmen gesetzt.

Fehlende echte Motive (für einen späteren Foto-/Videotag): Außenansicht mit Schild, Thomas Kern bei der Arbeit,
Hebebühne mit Kundenauto, Bremsenprüfstand, Reifenlager, HU-Prüfer am Freitag.

## 6 · Offen vor dem Go-live

Samstagszeiten, Handwerkskammer (Impressum), Domain und geschäftliche E-Mail, Hosting (Datenschutz),
Text über die Werkstatt, echte Fotos, Testanfrage über das Formular.
