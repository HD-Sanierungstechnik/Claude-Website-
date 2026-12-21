import { notFound } from "next/navigation";
import { listProjects } from "@/lib/projects";
import { WORKSPACE_SECTIONS } from "@/lib/sections";
import { SectionIntro } from "@/components/workspace/SectionIntro";

export const dynamicParams = false;

export function generateStaticParams() {
  return listProjects().flatMap((p) =>
    WORKSPACE_SECTIONS.filter((s) => s.slug).map((s) => ({ id: p.id, section: s.slug })),
  );
}

export default async function SectionPage({ params }: PageProps<"/projekte/[id]/[section]">) {
  const { section } = await params;
  const match = WORKSPACE_SECTIONS.find((s) => s.slug === section);
  if (!match) notFound();
  return <SectionIntro section={match} />;
}
