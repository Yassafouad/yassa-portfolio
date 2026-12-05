import Link from "next/link";
import type { Project } from "@/content/types";
import { site } from "@/content/site";
import { clientLabel } from "@/lib/projects";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { localeHref, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { ProjectImage } from "./ProjectImage";

interface Props {
  project: Project;
  next?: Project;
  locale?: Locale;
}

export function CaseStudy({ project: p, next, locale = "en" }: Props) {
  const d = getDictionary(locale);
  const t = d.caseStudy;
  return (
    <article>
      <header className="mx-auto max-w-[90rem] px-5 pt-10 sm:px-8 md:pt-14">
        <Link href={localeHref(locale, "/#work")} className="link text-sm text-stone hover:text-ink">
          {t.allWork}
        </Link>
        <h1 className="mt-6 font-display text-[clamp(3rem,11vw,10rem)] leading-[0.85] font-extrabold tracking-[-0.055em]">
          {p.title}
        </h1>
        <div className="mt-10 grid gap-8 border-t border-ink pt-8 md:grid-cols-12">
          <p className="font-display text-[clamp(1.35rem,2.4vw,2rem)] leading-snug font-medium tracking-[-0.01em] md:col-span-7">
            {p.summary}
          </p>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm md:col-span-4 md:col-start-9">
            {p.client ? (
              <div className="col-span-2">
                <dt className="text-stone">{t.client}</dt>
                <dd className="font-medium">{clientLabel(p, site.showClientNames, locale)}</dd>
              </div>
            ) : null}
            <div className="col-span-2">
              <dt className="text-stone">{t.role}</dt>
              <dd className="font-medium">{p.role}</dd>
            </div>
            <div>
              <dt className="text-stone">{t.year}</dt>
              <dd className="font-medium">{p.year}</dd>
            </div>
            <div>
              <dt className="text-stone">{t.platform}</dt>
              <dd className="font-medium">{p.platforms.map((x) => d.platforms[x]).join(locale === "ar" ? "، " : ", ")}</dd>
            </div>
            {p.live ? (
              <div className="col-span-2 flex flex-wrap gap-x-6 gap-y-2 pt-1 text-base">
                <ExternalLink href={p.live} className="link font-medium text-gold-ink">
                  {t.viewLive}
                </ExternalLink>
              </div>
            ) : null}
          </dl>
        </div>
      </header>

      <div className="mx-auto mt-12 max-w-[90rem] px-5 sm:px-8">
        <ProjectImage src={p.cover} alt={d.work.screenshot(p.title)} title={p.title} sizes="100vw" priority />
        {p.note ? (
          <p className="mt-4 max-w-[70ch] border-s-4 border-gold ps-4 text-sm text-stone">{p.note}</p>
        ) : null}
        {p.video ? (
          <section aria-labelledby="watch" className="mt-10 border-t border-ink pt-6">
            <h2 id="watch" className="font-display text-2xl font-bold tracking-[-0.02em]">
              {t.watchTitle}
            </h2>
            <p className="mt-2 max-w-[70ch] text-stone">{t.watchNote}</p>
            <video
              className="mt-5 aspect-[16/10] w-full bg-sand"
              controls
              muted
              playsInline
              preload="none"
              poster={p.video.poster}
              aria-label={t.watchTitle}
            >
              <source src={p.video.src} type="video/mp4" />
            </video>
          </section>
        ) : null}
        {p.live && p.demo?.length ? (
          <section aria-labelledby="try-demo" className="mt-10 max-w-[70ch] border-t border-ink pt-6">
            <h2 id="try-demo" className="font-display text-2xl font-bold tracking-[-0.02em]">
              {t.tryDemo}
            </h2>
            <ol aria-label={t.tryDemo} className="mt-4 list-decimal space-y-2 ps-6 text-lg marker:font-bold">
              {p.demo.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <ExternalLink href={p.live} className="link mt-5 inline-block font-medium text-gold-ink">
              {t.openDemo}
            </ExternalLink>
          </section>
        ) : null}
      </div>

      <div className="mx-auto grid max-w-[90rem] gap-14 px-5 py-20 sm:px-8 md:grid-cols-12">
        <div className="space-y-12 md:col-span-7">
          {p.problem ? (
            <section aria-labelledby="problem">
              <h2 id="problem" className="font-display text-3xl font-bold tracking-[-0.02em]">
                {t.problem}
              </h2>
              <p className="mt-4 max-w-[62ch] text-lg">{p.problem}</p>
            </section>
          ) : null}
          {p.solution ? (
            <section aria-labelledby="solution">
              <h2 id="solution" className="font-display text-3xl font-bold tracking-[-0.02em]">
                {t.built}
              </h2>
              <p className="mt-4 max-w-[62ch] text-lg">{p.solution}</p>
            </section>
          ) : null}
          {p.highlights?.length ? (
            <section aria-labelledby="highlights">
              <h2 id="highlights" className="font-display text-3xl font-bold tracking-[-0.02em]">
                {t.highlights}
              </h2>
              <ul aria-label={t.highlights} className="mt-4">
                {p.highlights.map((h) => (
                  <li key={h} className="border-t border-rule py-3 text-lg">
                    {h}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
        <aside className="md:col-span-4 md:col-start-9">
          <h2 className="font-display text-xl font-bold">{t.builtWith}</h2>
          <ul aria-label={t.builtWith} className="mt-4 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li key={s} dir="ltr" className="rounded-full border border-rule px-3 py-1 text-sm">
                {s}
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {p.gallery?.length ? (
        <div className="mx-auto grid max-w-[90rem] gap-4 px-5 pb-20 sm:px-8 md:grid-cols-2">
          {p.gallery.map((src, i) => (
            <ProjectImage
              key={src}
              src={src}
              alt={t.screenshotN(p.title, i + 2)}
              title={p.title}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          ))}
        </div>
      ) : null}

      {next ? (
        <Link
          href={localeHref(locale, `/work/${next.slug}`)}
          aria-label={t.nextLabel(next.title)}
          className="on-dark group block bg-night text-paper"
        >
          <span className="mx-auto block max-w-[90rem] px-5 py-16 sm:px-8 md:py-24">
            <span className="block text-lg">{t.nextProject}</span>
            <span className="mt-2 block font-display text-[clamp(2.5rem,8vw,7rem)] leading-[0.9] font-extrabold tracking-[-0.05em] underline-offset-[0.12em] group-hover:underline">
              {next.title}
            </span>
          </span>
        </Link>
      ) : null}
    </article>
  );
}
