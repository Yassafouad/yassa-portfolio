import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";

export function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <div className="on-dark relative isolate overflow-hidden bg-night text-paper">
        {/* Light: a warm key light from the right and a faint fill top-left. */}
        <div aria-hidden="true" className="hero-light pointer-events-none absolute inset-0 -z-10" />

        <div className="mx-auto grid max-w-[90rem] grid-cols-1 items-end gap-6 px-5 pt-14 sm:px-8 md:min-h-[min(86svh,52rem)] md:grid-cols-12 md:gap-0 md:pt-0">
          {/* Copy */}
          <div className="hero-copy relative z-20 md:col-span-7 md:self-center md:py-20">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-paper/15 bg-paper/5 px-3.5 py-1.5 text-sm font-medium">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#5CFF9D] opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-[#5CFF9D]" />
              </span>
              {site.availability}
            </p>

            <p className="mt-8 text-lg text-paper/70">Yassa Fouad, full-stack developer in Cairo</p>

            <h1
              id="hero-title"
              aria-label={site.headline}
              className="mt-3 font-display text-[clamp(2.6rem,6.2vw,5.75rem)] leading-[0.98] font-extrabold tracking-[-0.04em]"
            >
              <span aria-hidden="true">
                I build
                <br />
                <span data-rotator className="rotator text-gold">
                  {site.buildWords.map((w) => (
                    <span key={w}>{w}</span>
                  ))}
                </span>
                <br />
                that businesses run on.
              </span>
            </h1>

            <p className="mt-6 max-w-[46ch] text-lg text-paper/70">{site.subline}</p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={site.whatsapp} external variant="gold">
                Start a project
              </Button>
              <Button href="#work" variant="ghost-light">
                See my work
              </Button>
            </div>
          </div>

          {/* Portrait, lit from the side, with featured work beside it */}
          <div className="relative md:col-span-5 md:h-full">
            <div aria-hidden="true" className="hero-halo absolute top-0 left-[40%] -z-10 aspect-square w-[85%] -translate-x-1/2 rounded-full md:top-[6%]" />
            <div className="hero-portrait relative mx-auto w-[min(88vw,26rem)] md:absolute md:right-0 md:bottom-0 md:w-full md:max-w-[34rem]">
              <Image
                src="/images/yassa.webp"
                alt="Portrait of Yassa Fouad"
                width={1066}
                height={1264}
                priority
                sizes="(min-width: 768px) 38vw, 90vw"
                className="hero-photo block h-auto w-full"
              />
              {/* Directional light, cut to the exact silhouette of the photo. */}
              <div aria-hidden="true" className="hero-photo-light absolute inset-0" />
              {/* The bottom of the photo sinks into the night. */}
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-night to-transparent" />
            </div>

            <ul
              aria-label="Featured projects"
              className="relative z-20 -mt-10 flex gap-3 overflow-x-auto pb-8 md:absolute md:bottom-10 md:left-0 md:mt-0 lg:-left-10 md:flex-col md:overflow-visible md:pb-0"
            >
              {site.heroShowcase.map((p) => (
                <li key={p.slug} className="shrink-0">
                  <Link
                    href={`/work/${p.slug}`}
                    className="group flex items-center gap-3 rounded-xl border border-paper/15 bg-night/70 py-3 pr-5 pl-3 backdrop-blur-md transition-colors hover:border-gold"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-gold/15 text-gold">
                      <Icon name={p.icon} size={20} />
                    </span>
                    <span>
                      <span className="block font-display font-bold group-hover:text-gold">{p.title}</span>
                      <span className="block text-sm text-paper/60">{p.caption}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
