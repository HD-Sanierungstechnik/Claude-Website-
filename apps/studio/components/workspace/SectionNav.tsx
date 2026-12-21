"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WORKSPACE_SECTIONS, sectionHref } from "@/lib/sections";
import styles from "./SectionNav.module.css";

export function SectionNav({ projectId }: { projectId: string }) {
  const pathname = usePathname();
  const listRef = useRef<HTMLOListElement>(null);

  // Auf schmalen Bildschirmen ist die Navigation eine waagerechte Leiste: aktiven Bereich sichtbar halten.
  useEffect(() => {
    const list = listRef.current;
    const active = list?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!list || !active || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: Math.max(0, active.offsetLeft - list.clientWidth / 2 + active.offsetWidth / 2) });
  }, [pathname]);

  return (
    <nav aria-label="Projektbereiche" className={styles.nav}>
      <ol className={styles.list} ref={listRef}>
        {WORKSPACE_SECTIONS.map((s) => {
          const href = sectionHref(projectId, s.slug);
          const active = pathname.replace(/\/$/, "") === href;
          return (
            <li key={s.slug || "ueberblick"}>
              <Link href={href} className={styles.link} aria-current={active ? "page" : undefined}>
                <span className={styles.step}>{String(s.step).padStart(2, "0")}</span>
                <span className={styles.label}>{s.label}</span>
                {s.phase > 0 && <span className={styles.phase}>Phase {s.phase}</span>}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
