# Responsiv, Performance, Barrierefreiheit

Typ: Technik · Quellen: [Q1], [Q2], [Q5], [eigen] · Bewertung: **Empfohlen** (Pflicht)

Mobile ist eines der fünf Premium-Merkmale [Q2]. Mehr als die Hälfte der Besucher kommt per Handy,
bei Handwerk und Notfällen deutlich mehr.

## Mobile

- Testen mindestens auf 375 px, 390/430 px, Tablet 768 px (auch iPad quer) und Desktop [Q1][Q2].
- Automatisierte Screenshots mit Playwright für alle Breakpoints, Animationen dabei durchscrollen [Q1].
- Interaktive Elemente (Konfiguratoren, 3D, Hover) gezielt auf Mobil prüfen: „Mit all diesen
  Interaktionen kann es Probleme geben“ [Q2].
- Ebenen-Szenen auf Mobil vereinfachen: weniger Ebenen, weniger Bewegung, kleinere Bilder.
- Telefonnummer und Hauptbutton immer mit dem Daumen erreichbar (Click-to-Call).
- Keine horizontalen Scrollbalken, keine abgeschnittenen Headlines.

## Eigener Prüf-Durchgang [Q2] · **Empfohlen**

Nach dem Design einen eigenen Durchgang (ggf. separater Agent) nur für Mobile, Fehlerbehebung und
Dateigrößen-Komprimierung. Nicht mit Designänderungen mischen.

## Core Web Vitals verstehen [Q5.1]

- **LCP** (größtes Element sichtbar) < 2,5 s: Bilder komprimieren, moderne Formate, wenige Schriften,
  CDN, kein blockierendes JavaScript vor dem Hauptinhalt, wichtige Ressourcen per `preload`,
  `fetchpriority="high"` fürs Hero-Bild und `low` für Unwichtiges.
- **INP** (Reaktion auf Eingaben) < 200 ms: JavaScript reduzieren, aufteilen, verzögert laden.
  (Das Video nennt noch „FID“; FID wurde 2024 durch INP ersetzt.)
- **CLS** (Layout-Sprünge) < 0,1: Bilder immer mit `width`/`height` oder `aspect-ratio`, keine
  nachträglich eingeschobenen Elemente, keine überladenen Animationen.
- Werkzeuge: Netzwerk-Wasserfall in den DevTools, Web-Vitals-Erweiterung (zeigt, **welches** Element
  LCP/CLS verursacht), Unlighthouse (prüft alle Unterseiten auf einmal, auch in CI).

## Performance-Ziele [eigen]

- Lighthouse Performance, Accessibility, Best Practices, SEO ≥ 90.
- LCP < 2,5 s, CLS < 0,1, INP < 200 ms.
- JavaScript nur dort, wo es Wirkung hat; schwere Bibliotheken (3D, GSAP) nur laden, wo genutzt.

## Barrierefreiheit [eigen]

- `prefers-reduced-motion` respektieren.
- Semantisches HTML, Alt-Texte, Tastaturbedienung, sichtbarer Fokus.
- Kontrast WCAG AA.
