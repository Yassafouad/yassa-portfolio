import Link from "next/link";
import type { Project } from "@/content/types";
import { clientLabel } from "@/lib/projects";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { ProjectImage } from "./ProjectImage";

interface Props {
  project: Project;
  next?: Project;
}

export function CaseStudy({ project: p, next }: Props) {
  return (
    <article>
      <header className="mx-auto max-w-[90rem] px-5 pt-10 sm:px-8 md:pt-14">
        <Link href="/#work" className="link text-sm text-stone hover:text-ink">
          All work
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
                <dt className="text-stone">Client</dt>
                <dd className="font-medium">{clientLabel(p)}</dd>
              </div>
            ) : null}
            <div className="col-span-2">
              <dt className="text-stone">Role</dt>
              <dd className="font-medium">{p.role}</dd>
            </div>
            <div>
              <dt className="text-stone">Year</dt>
              <dd className="font-medium">{p.year}</dd>
            </div>
            <div>
              <dt className="text-stone">Platform</dt>
              <dd className="font-medium">{p.platforms.join(", ")}</dd>
            </div>
            {p.live ? (
              <div className="col-span-2 flex flex-wrap gap-x-6 gap-y-2 pt-1 text-base">
                <ExternalLink href={p.live} className="link font-medium text-gold-ink">
                  View live
                </ExternalLink>
              </div>
            ) : null}
          </dl>
        </div>
      </header>

      <div className="mx-auto mt-12 max-w-[90rem] px-5 sm:px-8">
        <ProjectImage src={p.cover} alt={`${p.title} screenshot`} title={p.title} sizes="100vw" priority />
        {p.note ? (
          <p className="mt-4 max-w-[70ch] border-l-4 border-gold pl-4 text-sm text-stone">{p.note}</p>
        ) : null}
        {p.live && p.demo?.length ? (
          <section aria-labelledby="try-demo" className="mt-10 max-w-[70ch] border-t border-ink pt-6">
            <h2 id="try-demo" className="font-display text-2xl font-bold tracking-[-0.02em]">
              Try the demo
            </h2>
            <ol aria-label="Try the demo" className="mt-4 list-decimal space-y-2 pl-6 text-lg marker:font-bold">
              {p.demo.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <ExternalLink href={p.live} className="link mt-5 inline-block font-medium text-gold-ink">
              Open the live demo
            </ExternalLink>
          </section>
        ) : null}
      </div>

      <div className="mx-auto grid max-w-[90rem] gap-14 px-5 py-20 sm:px-8 md:grid-cols-12">
        <div className="space-y-12 md:col-span-7">
          {p.problem ? (
            <section aria-labelledby="problem">
              <h2 id="problem" className="font-display text-3xl font-bold tracking-[-0.02em]">
                The problem
              </h2>
              <p className="mt-4 max-w-[62ch] text-lg">{p.problem}</p>
            </section>
          ) : null}
          {p.solution ? (
            <section aria-labelledby="solution">
              <h2 id="solution" className="font-display text-3xl font-bold tracking-[-0.02em]">
                What I built
              </h2>
              <p className="mt-4 max-w-[62ch] text-lg">{p.solution}</p>
            </section>
          ) : null}
          {p.highlights?.length ? (
            <section aria-labelledby="highlights">
              <h2 id="highlights" className="font-display text-3xl font-bold tracking-[-0.02em]">
                Highlights
              </h2>
              <ul aria-label="Highlights" className="mt-4">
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
          <h2 className="font-display text-xl font-bold">Built with</h2>
          <ul aria-label="Built with" className="mt-4 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li key={s} className="rounded-full border border-rule px-3 py-1 text-sm">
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
              alt={`${p.title} screenshot ${i + 2}`}
              title={p.title}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          ))}
        </div>
      ) : null}

      {next ? (
        <Link
          href={`/work/${next.slug}`}
          aria-label={`Next project: ${next.title}`}
          className="on-dark group block bg-night text-paper"
        >
          <span className="mx-auto block max-w-[90rem] px-5 py-16 sm:px-8 md:py-24">
            <span className="block text-lg">Next project</span>
            <span className="mt-2 block font-display text-[clamp(2.5rem,8vw,7rem)] leading-[0.9] font-extrabold tracking-[-0.05em] underline-offset-[0.12em] group-hover:underline">
              {next.title}
            </span>
          </span>
        </Link>
      ) : null}
    </article>
  );
}
