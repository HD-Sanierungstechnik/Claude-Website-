import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, listProjects } from "@/lib/projects";
import { SectionNav } from "@/components/workspace/SectionNav";
import styles from "./workspace.module.css";

export function generateStaticParams() {
  return listProjects().map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: LayoutProps<"/projekte/[id]">) {
  const { id } = await params;
  return { title: getProject(id)?.client ?? "Projekt nicht gefunden" };
}

export default async function WorkspaceLayout({ children, params }: LayoutProps<"/projekte/[id]">) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();

  return (
    <div className="container">
      <header className={styles.head}>
        <p className="eyebrow">
          <Link href="/" className={styles.crumb}>Projekte</Link> <span aria-hidden="true">/</span> {project.name}
        </p>
        <h1 className={`${styles.client} rise`}>{project.client}</h1>
        <p className={`${styles.meta} rise rise-2`}>{project.industry} · {project.location}</p>
      </header>
      <div className={styles.body}>
        <SectionNav projectId={project.id} />
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
