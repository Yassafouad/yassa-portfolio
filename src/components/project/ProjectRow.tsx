import Link from "next/link";
import type { Project } from "@/content/types";
import { ProjectImage } from "./ProjectImage";
import { Icon, platformIcon } from "@/components/ui/icons";
import { localeHref, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";

interface Props {
  project: Project;
  flip?: boolean;
  locale?: Locale;
}

/** A large index row: screenshot on one side, story on the other. */
export function ProjectRow({ project, flip = false, locale = "en" }: Props) {
  const d = getDictionary(locale);
  const href = localeHref(locale, `/work/${project.slug}`);
  return (
    <article className="grid items-center gap-8 border-t border-ink py-12 md:grid-cols-12 md:gap-12 md:py-16">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className={`group block md:col-span-7 ${flip ? "md:order-2" : ""}`}
      >
        <ProjectImage
          src={project.cover}
          alt={d.work.screenshot(project.title)}
          title={project.title}
          className="transition-transform duration-300 group-hover:scale-[1.01]"
        />
      </Link>
      <div className="md:col-span-5">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-stone">
          <span>{project.year}</span>
          {project.platforms.map((p) => (
            <span key={p} className="inline-flex items-center gap-1.5">
              <Icon name={platformIcon[p]} size={16} />
              {d.platforms[p]}
            </span>
          ))}
        </p>
        <h3 className="mt-3 font-display text-[clamp(2rem,4vw,3.5rem)] leading-[0.95] font-extrabold tracking-[-0.035em]">
          {project.title}
        </h3>
        <p className="mt-4 max-w-[46ch] text-lg">{project.summary}</p>
        <ul aria-label={d.work.builtWith} className="mt-5 flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((s) => (
            <li key={s} dir="ltr" className="rounded-full border border-rule px-3 py-1 text-sm">
              {s}
            </li>
          ))}
        </ul>
        <Link href={href} className="link mt-7 inline-block font-medium text-gold-ink">
          {d.work.readCaseStudy(project.title)}
        </Link>
      </div>
    </article>
  );
}
