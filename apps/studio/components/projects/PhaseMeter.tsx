import { STATUS_ORDER, type ProjectStatus } from "@/lib/projects";
import styles from "./PhaseMeter.module.css";

export function PhaseMeter({ status }: { status: ProjectStatus }) {
  const current = STATUS_ORDER.findIndex((s) => s.status === status);
  const label = STATUS_ORDER[current]?.label ?? "";
  return (
    <div className={styles.meter}>
      <span className="visually-hidden">Phase {current + 1} von {STATUS_ORDER.length}: </span>
      <ol className={styles.track} aria-hidden="true">
        {STATUS_ORDER.map((s, i) => (
          <li key={s.status} className={i < current ? styles.done : i === current ? styles.current : styles.todo} />
        ))}
      </ol>
      <span className={styles.label}>{label}</span>
    </div>
  );
}
