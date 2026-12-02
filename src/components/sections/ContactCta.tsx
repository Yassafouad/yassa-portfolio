import { site } from "@/content/site";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/icons";

export function ContactCta() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="pt-24 md:pt-32">
      <div className="on-dark bg-night text-paper">
        <div className="mx-auto max-w-[90rem] px-5 py-20 sm:px-8 md:py-28">
          <h2
            id="contact-title"
            className="max-w-[12ch] font-display text-[clamp(3.25rem,10vw,9rem)] leading-[0.86] font-extrabold tracking-[-0.05em]"
          >
            Let&apos;s build something.
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-12">
            <p className="max-w-[44ch] text-xl text-paper/80 md:col-span-6">
              Tell me what you&apos;re making, who it&apos;s for and when you need it. I&apos;m based in Cairo (GMT+2) and
              work with clients in any time zone.
            </p>
            <div className="flex flex-col items-start gap-5 md:col-span-6">
              <ExternalLink
                href={site.whatsapp}
                className="inline-flex items-center gap-2.5 rounded-full bg-gold px-6 py-3 font-medium text-ink transition-colors hover:bg-paper"
              >
                <Icon name="whatsapp" size={22} weight="fill" />
                Message me on WhatsApp
              </ExternalLink>
              <a href={`mailto:${site.email}`} className="link inline-flex items-center gap-2.5 text-lg">
                <Icon name="email" size={22} className="text-gold" />
                {site.email}
              </a>
              <ExternalLink href={site.linkedin} className="link inline-flex items-center gap-2.5 text-lg">
                <Icon name="linkedin" size={22} className="text-gold" />
                LinkedIn
              </ExternalLink>
              <ExternalLink href={site.github} className="link inline-flex items-center gap-2.5 text-lg">
                <Icon name="github" size={22} className="text-gold" />
                GitHub
              </ExternalLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
