import type { WorkspaceSection } from "@/lib/sections";
import styles from "./SectionIntro.module.css";

/** Ehrlicher Platzhalter für Bereiche, die in einer späteren Phase gebaut werden. */
export function SectionIntro({ section }: { section: WorkspaceSection }) {
  return (
    <article className={`${styles.intro} rise`}>
      <p className={styles.number} aria-hidden="true">{String(section.step).padStart(2, "0")}</p>
      <h2 className={styles.title}>{section.label}</h2>
      <p className={styles.lead}>{section.description}</p>
      <div className={styles.status}>
        <span className={styles.dot} aria-hidden="true" />
        Entsteht in Phase {section.phase}
      </div>
      <ul className={styles.features}>
        {section.features.map((f) => <li key={f}>{f}</li>)}
      </ul>
    </article>
  );
}
