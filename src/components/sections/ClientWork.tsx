import Link from "next/link";
import { clientLabel, getProjects } from "@/lib/projects";
import { reviews } from "@/content/reviews";
import type { Project } from "@/content/types";
import { ProjectImage } from "@/components/project/ProjectImage";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

function liveLabel(p: Project) {
  return p.platforms.includes("Game") ? `Play ${p.title}` : "Visit a live page";
}

function Intro({ project }: { project: Project }) {
  return (
    <>
      <p className="text-sm text-stone">For</p>
      <p className="font-display text-2xl font-bold tracking-[-0.02em]">{clientLabel(project)}</p>
      <h3 className="mt-6 font-display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1] font-extrabold tracking-[-0.03em]">
        {project.title}
      </h3>
      <p className="mt-4 max-w-[46ch] text-lg">{project.summary}</p>
      <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 font-medium">
        <Link href={`/work/${project.slug}`} className="link text-gold-ink">
          Read the case study<span className="sr-only">: {project.title}</span>
        </Link>
        {project.live ? (
          <ExternalLink href={project.live} className="link">
            {liveLabel(project)}
          </ExternalLink>
        ) : null}
      </div>
    </>
  );
}

export function ClientWork() {
  const [travel, ...others] = getProjects("client");
  return (
    <section
      id="client-work"
      aria-labelledby="client-work-title"
      className="mx-auto max-w-[90rem] px-5 pt-24 sm:px-8 md:pt-32"
    >
      <SectionHeading id="client-work-title" title="Client work">
        Work delivered for paying clients: bilingual campaign pages for Saudi travel agencies, and a browser game
        for an Upwork client.
      </SectionHeading>
      <article className="grid gap-8 border-t border-ink pt-12 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <Intro project={travel} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:col-span-7">
          <ProjectImage
            src={travel.cover}
            alt="Saudi Travel Guide landing page"
            title="Saudi Travel Guide"
            sizes="(min-width: 768px) 30vw, 100vw"
          />
          <ProjectImage
            src={travel.gallery?.[0]}
            alt="Discover Makkah landing page"
            title="Discover Makkah"
            sizes="(min-width: 768px) 30vw, 100vw"
          />
        </div>
      </article>
      {others.map((p) => {
        const review = reviews.find((r) => r.project.startsWith(p.title));
        return (
          <article key={p.slug} className="mt-16 grid gap-8 border-t border-rule pt-12 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-5">
              <Intro project={p} />
              {review ? (
                <figure className="mt-8 max-w-[46ch] border-l-4 border-gold pl-4">
                  <blockquote>
                    <p>&ldquo;{review.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption className="mt-2 text-sm text-stone">
                    Client review on Upwork, {review.date}
                  </figcaption>
                </figure>
              ) : null}
            </div>
            <div className="md:col-span-7">
              <ProjectImage
                src={p.cover}
                alt={`${p.title} screenshot`}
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
