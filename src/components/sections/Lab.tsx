import { getProjects } from "@/lib/projects";
import type { Project } from "@/content/types";
import { ProjectImage } from "@/components/project/ProjectImage";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

function actionLabel(p: Project) {
  return p.platforms.includes("Game") ? `Play ${p.title}` : `Open ${p.title}`;
}

export function Lab() {
  const items = getProjects("lab");
  return (
    <section id="lab" aria-labelledby="lab-title" className="mx-auto max-w-[90rem] px-5 pt-24 sm:px-8 md:pt-32">
      <SectionHeading id="lab-title" title="Lab">
        Experiments in 3D, editorial design and interfaces. Where I try things before clients need them.
      </SectionHeading>
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <article key={p.slug}>
            <ProjectImage
              src={p.cover}
              alt={`${p.title} screenshot`}
              title={p.title}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
            />
            <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em]">{p.title}</h3>
            <p className="mt-1 text-stone">{p.summary}</p>
            <p className="mt-2 text-sm text-stone">{p.stack.join(", ")}</p>
            {p.live ? (
              <ExternalLink href={p.live} className="link mt-3 inline-block font-medium text-gold-ink">
                {actionLabel(p)}
              </ExternalLink>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
