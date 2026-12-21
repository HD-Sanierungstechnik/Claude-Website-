import Link from "next/link";
import type { Project } from "@/lib/projects";
import { PhaseMeter } from "./PhaseMeter";
import styles from "./ProjectList.module.css";

const dateFormat = new Intl.DateTimeFormat("de-DE", { day: "numeric", month: "long" });

export function ProjectList({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyTitle}>Noch kein Projekt.</p>
        <p className={styles.emptyText}>
          Jedes Projekt beginnt mit einem Briefing. Lege das erste an, sobald Projekte angelegt werden können.
        </p>
      </div>
    );
  }
  return (
    <ol className={styles.list}>
      {projects.map((p, i) => (
        <li key={p.id}>
          <Link href={`/projekte/${p.id}`} className={styles.row}>
            <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>
            <span className={styles.main}>
              <span className={styles.client}>{p.client}</span>
              <span className={styles.meta}>{p.industry} · {p.location} · {p.name}</span>
            </span>
            <span className={styles.phase}><PhaseMeter status={p.status} /></span>
            <span className={styles.date}>
              <time dateTime={p.updatedAt}>{dateFormat.format(new Date(p.updatedAt))}</time>
            </span>
            <span className={styles.arrow} aria-hidden="true">→</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
