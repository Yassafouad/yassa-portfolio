import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/project/CaseStudy";
import { getAllSlugs, getNextProject, getProject } from "@/lib/projects";
import { alternates, shareImage } from "@/lib/seo";
import type { Locale } from "@/i18n/config";

/** Only case studies and client work have pages; lab items 404. */
function findPage(slug: string, locale: Locale) {
  return getAllSlugs().includes(slug) ? getProject(slug, locale) : undefined;
}

export function workStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export function workMetadata(slug: string, locale: Locale): Metadata {
  const p = findPage(slug, locale);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    openGraph: { title: p.title, description: p.summary, images: [shareImage] },
    alternates: alternates(locale, `/work/${slug}`),
  };
}

export function WorkPage({ slug, locale }: { slug: string; locale: Locale }) {
  const project = findPage(slug, locale);
  if (!project) notFound();
  return <CaseStudy project={project} next={getNextProject(slug, locale)} locale={locale} />;
}
