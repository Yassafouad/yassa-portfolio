import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { ExternalLink } from "@/components/ui/ExternalLink";

export function ContactCta() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="pt-24 md:pt-32">
      <div className="on-ultra bg-ultra text-paper">
        <div className="mx-auto max-w-[90rem] px-5 py-20 sm:px-8 md:py-28">
          <h2
            id="contact-title"
            className="max-w-[12ch] font-display text-[clamp(3.25rem,10vw,9rem)] leading-[0.86] font-extrabold tracking-[-0.05em]"
          >
            Let&apos;s build something.
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-12">
            <p className="max-w-[44ch] text-xl md:col-span-6">
              Tell me what you&apos;re making, who it&apos;s for and when you need it. I&apos;m based in Cairo (GMT+2) and work with clients in any time zone.
            </p>
            <div className="flex flex-col items-start gap-5 md:col-span-6">
              <Button href={site.whatsapp} external variant="inverse">
                Message me on WhatsApp
              </Button>
              <a href={`mailto:${site.email}`} className="link text-lg">
                {site.email}
              </a>
              <ExternalLink href={site.linkedin} className="link text-lg">
                LinkedIn
              </ExternalLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
