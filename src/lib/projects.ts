import { projects } from "@/content/projects";
import { site } from "@/content/site";
import type { Project, ProjectKind } from "@/content/types";

export function getProjects(kind?: ProjectKind): Project[] {
  const list = kind ? projects.filter((p) => p.kind === kind) : projects;
  return [...list].sort((a, b) => a.order - b.order);
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Slugs that get their own /work/[slug] page (case studies + client work). */
export function getAllSlugs(): string[] {
  return [...getProjects("case-study"), ...getProjects("client")].map((p) => p.slug);
}

export function getNextProject(slug: string): Project | undefined {
  const pages = getAllSlugs();
  const i = pages.indexOf(slug);
  if (i === -1) return undefined;
  return getProject(pages[(i + 1) % pages.length]);
}

export function clientLabel(p: Project, showNames: boolean = site.showClientNames): string {
  if (!p.client) return "";
  return showNames ? p.client : (p.clientAnon ?? "Saudi travel agency");
}
