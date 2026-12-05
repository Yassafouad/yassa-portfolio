import Link from "next/link";
import { clientLabel, getProjects } from "@/lib/projects";
import { reviews } from "@/content/reviews";
import { site } from "@/content/site";
import type { Project } from "@/content/types";
import { ProjectImage } from "@/components/project/ProjectImage";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { localeHref, type Locale } from "@/i18n/config";
import { formatMonth, getDictionary } from "@/i18n/ui";

function Intro({ project, locale }: { project: Project; locale: Locale }) {
  const t = getDictionary(locale).client;
  return (
    <>
      <p className="text-sm text-stone">{t.for}</p>
      <p className="font-display text-2xl font-bold tracking-[-0.02em]">
        {clientLabel(project, site.showClientNames, locale)}
      </p>
      <h3 className="mt-6 font-display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1] font-extrabold tracking-[-0.03em]">
        {project.title}
      </h3>
      <p className="mt-4 max-w-[46ch] text-lg">{project.summary}</p>
      <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 font-medium">
        <Link href={localeHref(locale, `/work/${project.slug}`)} className="link text-gold-ink">
          {t.readCaseStudy}
          <span className="sr-only">: {project.title}</span>
        </Link>
        {project.live ? (
          <ExternalLink href={project.live} className="link">
            {project.platforms.includes("Game") ? t.play(project.title) : t.visitLive}
          </ExternalLink>
        ) : null}
      </div>
    </>
  );
}

export function ClientWork({ locale = "en" }: { locale?: Locale }) {
  const d = getDictionary(locale);
  const t = d.client;
  const [travel, ...others] = getProjects("client", locale);
  const englishTitles = new Map(getProjects("client").map((p) => [p.slug, p.title]));
  return (
    <section
      id="client-work"
      aria-labelledby="client-work-title"
      className="mx-auto max-w-[90rem] px-5 pt-24 sm:px-8 md:pt-32"
    >
      <SectionHeading id="client-work-title" title={t.title}>
        {t.intro}
      </SectionHeading>
      <article className="grid gap-8 border-t border-ink pt-12 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <Intro project={travel} locale={locale} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:col-span-7">
          <ProjectImage
            src={travel.cover}
            alt={t.travelImages[0].alt}
            title={t.travelImages[0].title}
            sizes="(min-width: 768px) 30vw, 100vw"
          />
          <ProjectImage
            src={travel.gallery?.[0]}
            alt={t.travelImages[1].alt}
            title={t.travelImages[1].title}
            sizes="(min-width: 768px) 30vw, 100vw"
          />
        </div>
      </article>
      {others.map((p) => {
        const review = reviews.find((r) => r.project.startsWith(englishTitles.get(p.slug) ?? p.title));
        return (
          <article key={p.slug} className="mt-16 grid gap-8 border-t border-rule pt-12 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-5">
              <Intro project={p} locale={locale} />
              {review ? (
                <figure className="mt-8 max-w-[46ch] border-s-4 border-gold ps-4">
                  <blockquote lang="en" dir="ltr">
                    <p>&ldquo;{review.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption className="mt-2 text-sm text-stone">{t.review(formatMonth(locale, review.date))}</figcaption>
                </figure>
              ) : null}
            </div>
            <div className="md:col-span-7">
              <ProjectImage
                src={p.cover}
                alt={d.work.screenshot(p.title)}
                title={p.title}
                sizes="(min-width: 768px) 55vw, 100vw"
              />
            </div>
          </article>
        );
      })}
    </section>
  );
}
