import Image from "next/image";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section aria-labelledby="hero-title">
      {/* The poster: giant name with the portrait standing in front of it. */}
      <div className="on-ultra relative isolate overflow-hidden bg-ultra text-paper">
        <div className="relative mx-auto h-[min(88svh,52rem)] min-h-[30rem] max-w-[90rem] px-5 sm:px-8">
          <p className="relative z-20 inline-flex items-center gap-2.5 pt-8 text-[0.95rem] font-medium">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#5CFF9D] opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2.5 rounded-full bg-[#5CFF9D]" />
            </span>
            {site.availability}
          </p>

          <p
            aria-hidden="true"
            className="hero-name absolute top-20 left-3 z-0 md:top-auto md:bottom-[-0.08em] font-display text-[clamp(6rem,23vw,21rem)] leading-[0.8] font-extrabold tracking-[-0.055em] sm:left-6"
          >
            Yassa
            <br />
            Fouad
          </p>

          <Image
            src="/images/yassa.webp"
            alt="Portrait of Yassa Fouad"
            width={1066}
            height={1264}
            priority
            sizes="(min-width: 768px) 50vw, 80vw"
            className="hero-portrait absolute right-[-10%] bottom-0 z-10 h-[62%] w-auto max-w-none object-contain object-bottom sm:right-[-6%] md:right-[-12%] md:h-[80%] lg:right-[-4%] lg:h-[86%] xl:right-[1%] xl:h-[88%]"
          />
        </div>
      </div>

      {/* The pitch */}
      <div className="mx-auto grid max-w-[90rem] gap-8 px-5 py-14 sm:px-8 md:grid-cols-12 md:py-20">
        <h1
          id="hero-title"
          className="font-display text-[clamp(2.1rem,4.6vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.03em] md:col-span-8"
        >
          {site.headline}
        </h1>
        <div className="flex flex-col justify-end gap-7 md:col-span-4">
          <p className="max-w-[38ch] text-lg text-stone">{site.subline}</p>
          <div className="flex flex-wrap gap-3">
            <Button href={site.whatsapp} external>
              Start a project
            </Button>
            <Button href="#work" variant="outline">
              See my work
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
