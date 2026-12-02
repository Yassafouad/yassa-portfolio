import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/project/CaseStudy";
import { getAllSlugs, getNextProject, getProject } from "@/lib/projects";

/** Every slug is prerendered; unknown ones are rejected by src/proxy.ts. */
export const instant = false;

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

/** Only case studies and client work have pages; lab items 404. */
function findPage(slug: string) {
  return getAllSlugs().includes(slug) ? getProject(slug) : undefined;
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = findPage(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    openGraph: { title: p.title, description: p.summary },
  };
}

export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = findPage(slug);
  if (!project) notFound();
  return <CaseStudy project={project} next={getNextProject(slug)} />;
}
