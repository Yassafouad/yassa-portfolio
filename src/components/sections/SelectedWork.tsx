import { getProjects } from "@/lib/projects";
import { ProjectRow } from "@/components/project/ProjectRow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";

export function SelectedWork({ locale = "en" }: { locale?: Locale }) {
  const t = getDictionary(locale).work;
  const projects = getProjects("case-study", locale);
  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-[90rem] px-5 pt-24 sm:px-8 md:pt-32">
      <SectionHeading id="work-title" title={t.title}>
        {t.intro}
      </SectionHeading>
      {projects.map((p, i) => (
        <ProjectRow key={p.slug} project={p} flip={i % 2 === 1} locale={locale} />
      ))}
    </section>
  );
}
