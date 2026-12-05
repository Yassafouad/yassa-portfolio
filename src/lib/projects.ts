import { projects } from "@/content/projects";
import { projectsAr } from "@/content/ar";
import { site } from "@/content/site";
import type { Project, ProjectKind } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";

function localize(p: Project, locale: Locale): Project {
  if (locale === "en") return p;
  return { ...p, ...projectsAr[p.slug] };
}

export function getProjects(kind?: ProjectKind, locale: Locale = "en"): Project[] {
  const list = kind ? projects.filter((p) => p.kind === kind) : projects;
  return [...list].sort((a, b) => a.order - b.order).map((p) => localize(p, locale));
}

export function getProject(slug: string, locale: Locale = "en"): Project | undefined {
  const p = projects.find((x) => x.slug === slug);
  return p ? localize(p, locale) : undefined;
}

/** Slugs that get their own /work/[slug] page (case studies + client work). */
export function getAllSlugs(): string[] {
  return [...getProjects("case-study"), ...getProjects("client")].map((p) => p.slug);
}

export function getNextProject(slug: string, locale: Locale = "en"): Project | undefined {
  const pages = getAllSlugs();
  const i = pages.indexOf(slug);
  if (i === -1) return undefined;
  return getProject(pages[(i + 1) % pages.length], locale);
}

export function clientLabel(p: Project, showNames: boolean = site.showClientNames, locale: Locale = "en"): string {
  if (!p.client) return "";
  return showNames ? p.client : (p.clientAnon ?? getDictionary(locale).anonClient);
}
