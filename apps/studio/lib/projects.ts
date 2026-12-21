export type ProjectStatus = "briefing" | "konzept" | "umsetzung" | "abgabe";

export type Project = {
  id: string;
  name: string;
  client: string;
  industry: string;
  location: string;
  status: ProjectStatus;
  updatedAt: string;
  note: string;
};

export const STATUS_ORDER: { status: ProjectStatus; label: string }[] = [
  { status: "briefing", label: "Briefing" },
  { status: "konzept", label: "Konzept" },
  { status: "umsetzung", label: "Umsetzung" },
  { status: "abgabe", label: "Abgabe" },
];

// Phase 0: feste Daten. Phase 1 ersetzt diese Quelle durch SQLite, die Funktionen bleiben.
const PROJECTS: Project[] = [
  {
    id: "kfz-kern",
    name: "Eigene Website",
    client: "Kfz-Werkstatt Thomas Kern",
    industry: "Kfz-Werkstatt",
    location: "Abenberg",
    status: "briefing",
    updatedAt: "2026-12-09",
    note: "Pilotprojekt. Eigenständige Seite statt Netzwerk-Baukasten. Fotos und Videos folgen.",
  },
];

export function listProjects(): Project[] {
  return [...PROJECTS].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function getProject(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}
