import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject } from "@/lib/projects";
import { WORKSPACE_SECTIONS, sectionHref } from "@/lib/sections";
import styles from "./overview.module.css";

export default async function ProjectOverview({ params }: PageProps<"/projekte/[id]">) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();
  const steps = WORKSPACE_SECTIONS.filter((s) => s.slug);
  const next = steps[0];

  return (
    <div className={styles.grid}>
      {next && (
        <section className={`${styles.next} rise`} aria-labelledby="naechster-schritt">
          <p className={styles.nextEyebrow}>Nächster Schritt</p>
          <h2 id="naechster-schritt" className={styles.nextTitle}>{next.label} ausfüllen</h2>
          <p className={styles.nextText}>{next.description}</p>
          <Link href={sectionHref(project.id, next.slug)} className={styles.nextLink}>
            Zum {next.label} <span aria-hidden="true">→</span>
          </Link>
        </section>
      )}

      <section className="rise rise-2" aria-labelledby="notiz">
        <h2 id="notiz" className="eyebrow">Notiz</h2>
        <p className={styles.note}>{project.note}</p>
      </section>

      <section className={`${styles.flow} rise rise-3`} aria-labelledby="ablauf">
        <h2 id="ablauf" className="eyebrow">Ablauf</h2>
        <ol className={styles.steps}>
          {steps.map((s) => (
            <li key={s.slug}>
              <Link href={sectionHref(project.id, s.slug)} className={styles.step}>
                <span className={styles.stepNo}>{String(s.step).padStart(2, "0")}</span>
                <span className={styles.stepLabel}>{s.label}</span>
                <span className={styles.stepText}>{s.description}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
