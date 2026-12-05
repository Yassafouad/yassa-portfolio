import { getProjects } from "@/lib/projects";
import { ProjectImage } from "@/components/project/ProjectImage";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";

export function Lab({ locale = "en" }: { locale?: Locale }) {
  const d = getDictionary(locale);
  const t = d.lab;
  const items = getProjects("lab", locale);
  return (
    <section id="lab" aria-labelledby="lab-title" className="mx-auto max-w-[90rem] px-5 pt-24 sm:px-8 md:pt-32">
      <SectionHeading id="lab-title" title={t.title}>
        {t.intro}
      </SectionHeading>
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <article key={p.slug}>
            <ProjectImage
              src={p.cover}
              alt={d.work.screenshot(p.title)}
              title={p.title}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
            />
            <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em]">{p.title}</h3>
            <p className="mt-1 text-stone">{p.summary}</p>
            <p dir="ltr" className="mt-2 text-start text-sm text-stone rtl:text-end">
              {p.stack.join(", ")}
            </p>
            {p.live ? (
              <ExternalLink href={p.live} className="link mt-3 inline-block font-medium text-gold-ink">
                {p.platforms.includes("Game") ? t.play(p.title) : t.open(p.title)}
              </ExternalLink>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
