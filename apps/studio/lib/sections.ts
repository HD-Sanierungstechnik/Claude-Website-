export type WorkspaceSection = {
  slug: string;
  label: string;
  step: number;
  phase: number;
  description: string;
  features: string[];
};

/** Bereiche eines Projekt-Workspaces in der Reihenfolge des Arbeitsablaufs. */
export const WORKSPACE_SECTIONS: WorkspaceSection[] = [
  { slug: "", label: "Überblick", step: 1, phase: 0, description: "Stand des Projekts und nächster Schritt.", features: ["Fortschritt über alle Schritte", "Nächste Aufgabe auf einen Blick"] },
  { slug: "briefing", label: "Briefing", step: 2, phase: 1, description: "Unternehmen, Zielgruppe, Ziele, Wünsche. Das System stellt Rückfragen, wo etwas fehlt.", features: ["Alle Angaben zu Unternehmen, Zielgruppe und Zielen", "Rückfragen bei Lücken statt Raten", "Referenz-Websites mit Analyse, was daran gut ist"] },
  { slug: "medien", label: "Medien", step: 3, phase: 1, description: "Logos, Fotos und Videos. Jede Datei wird nach Motiv, Licht, Farbe und Perspektive analysiert.", features: ["Hochladen per Drag-and-drop", "Automatische Bildanalyse und Farbpaletten", "Bild-KI für Ebenen und Lichtstimmung (Phase 5)"] },
  { slug: "konzept", label: "Konzept", step: 4, phase: 2, description: "Drei Gestaltungsrichtungen zur Wahl, danach das ausgearbeitete Designkonzept.", features: ["Branchen- und Zielgruppenanalyse", "Farben, Schriften, Bildsprache, Seitenstruktur", "Animationskonzept, in dem jede Bewegung einen Zweck hat"] },
  { slug: "vorschau", label: "Vorschau", step: 5, phase: 3, description: "Die gebaute Seite auf Handy, Tablet und Desktop, mit Qualitätsbericht.", features: ["Umschalten zwischen Handy, Tablet und Desktop", "Lighthouse, Barrierefreiheit und Kontrast geprüft", "Selbstkritik nach den drei Leitfragen"] },
  { slug: "bearbeiten", label: "Bearbeiten", step: 6, phase: 4, description: "Abschnitt anklicken, Änderung beschreiben, Vorher und Nachher vergleichen.", features: ["Änderungen nur an den betroffenen Komponenten", "Automatische Tests vor dem Übernehmen", "Du entscheidest: übernehmen oder verwerfen"] },
  { slug: "versionen", label: "Versionen", step: 7, phase: 4, description: "Jede übernommene Änderung als Version. Vergleichen und zurückspringen.", features: ["Jede Version mit Beschreibung und Screenshots", "Zwei Versionen nebeneinander vergleichen", "Mit einem Klick zurück"] },
];

export function sectionHref(projectId: string, slug: string): string {
  return slug ? `/projekte/${projectId}/${slug}` : `/projekte/${projectId}`;
}
