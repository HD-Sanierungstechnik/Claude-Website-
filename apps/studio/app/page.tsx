import { listProjects } from "@/lib/projects";
import { ProjectList } from "@/components/projects/ProjectList";
import styles from "./page.module.css";

export default function HomePage() {
  const projects = listProjects();
  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.head}>
        <p className="eyebrow rise">Projekte · {projects.length} aktiv</p>
        <h1 className={`${styles.title} rise rise-2`}>
          Jede Seite <em>ein Unikat.</em>
        </h1>
        <div className={`${styles.aside} rise rise-3`}>
          <p>Briefing, Konzept, Umsetzung und Abgabe für jeden Kunden in einem eigenen Workspace.</p>
          <div className={styles.newProject}>
            <button type="button" className={styles.button} disabled aria-describedby="neu-hinweis">
              Neues Projekt
            </button>
            <span id="neu-hinweis" className={styles.hint}>Verfügbar ab Phase 1</span>
          </div>
        </div>
      </header>
      <section aria-labelledby="liste" className="rise rise-3">
        <h2 id="liste" className="visually-hidden">Alle Projekte</h2>
        <ProjectList projects={projects} />
      </section>
    </div>
  );
}
