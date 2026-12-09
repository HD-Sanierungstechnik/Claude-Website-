import Link from "next/link";
import styles from "./Masthead.module.css";

export function Masthead() {
  return (
    <header className={styles.masthead}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.mark} aria-label="HD Studio, zur Projektübersicht">
          <span className={styles.hd}>HD</span>
          <span className={styles.word}>Studio</span>
        </Link>
        <nav aria-label="Hauptnavigation">
          <Link href="/" className={styles.navLink}>Projekte</Link>
        </nav>
      </div>
    </header>
  );
}
