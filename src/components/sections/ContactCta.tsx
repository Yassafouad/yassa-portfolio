import { site } from "@/content/site";
import { upwork } from "@/content/reviews";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon, type IconName } from "@/components/ui/icons";

const brief: { icon: IconName; text: string }[] = [
  { icon: "idea", text: "What you're building" },
  { icon: "users", text: "Who it's for" },
  { icon: "calendar", text: "When you need it" },
];

export function ContactCta() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="px-3 pt-24 pb-16 sm:px-5 md:pt-32 md:pb-24"
    >
      {/* A lit panel, set apart from the footer by the paper around it. */}
      <div className="on-dark relative isolate mx-auto max-w-[90rem] overflow-hidden rounded-[2rem] bg-night text-paper">
        <div aria-hidden="true" className="hero-light pointer-events-none absolute inset-0 -z-10" />

        <div className="grid gap-12 px-6 py-16 sm:px-10 md:grid-cols-12 md:gap-8 md:py-20 lg:px-16 lg:py-24">
          <div className="md:col-span-6 lg:col-span-7">
            <h2
              id="contact-title"
              className="font-display text-[clamp(2.6rem,6vw,5.25rem)] leading-[0.98] font-extrabold tracking-[-0.04em]"
            >
              Let&apos;s build something.
            </h2>
            <p className="mt-6 max-w-[44ch] text-lg text-paper/70">
              Send me a short message with these three things and we&apos;ll take it from there.
            </p>
            <ul aria-label="What to send me" className="mt-8 space-y-4">
              {brief.map((b) => (
                <li key={b.text} className="flex items-center gap-4 text-lg font-medium">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-gold/15 text-gold">
                    <Icon name={b.icon} size={22} />
                  </span>
                  {b.text}
                </li>
              ))}
            </ul>
            <p className="mt-10 flex items-center gap-2 text-sm text-paper/60">
              <Icon name="pin" size={16} />
              Based in Cairo (GMT+2), working with clients in any time zone.
            </p>
          </div>

          <div className="flex flex-col gap-4 md:col-span-6 md:self-end lg:col-span-5">
            <ExternalLink
              href={site.whatsapp}
              className="group flex items-center gap-4 rounded-2xl bg-gold p-5 text-ink transition-colors hover:bg-paper sm:p-6"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-gold">
                <Icon name="whatsapp" size={26} weight="fill" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-xl font-bold">Message me on WhatsApp</span>
                <span className="block text-ink/70">{site.whatsappNumber}</span>
              </span>
              <Icon
                name="arrow-up-right"
                size={22}
                className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </ExternalLink>

            <a
              href={`mailto:${site.email}`}
              className="group flex items-center gap-4 rounded-2xl border border-paper/15 bg-paper/5 p-5 transition-colors hover:border-gold sm:p-6"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                <Icon name="email" size={24} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-xl font-bold">Email me</span>
                <span className="block truncate text-paper/70">{site.email}</span>
              </span>
              <Icon
                name="arrow-up-right"
                size={22}
                className="shrink-0 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <p className="mt-2 text-paper/70">
              Prefer to work through Upwork?{" "}
              <ExternalLink href={upwork.url} className="link font-medium text-paper">
                Hire me on Upwork
              </ExternalLink>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
