import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { getSiteText, getTimeline } from "@/lib/content";

export function About({ locale = "en" }: { locale?: Locale }) {
  const t = getDictionary(locale).about;
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-[90rem] px-5 pt-24 sm:px-8 md:pt-32">
      <SectionHeading id="about-title" title={t.title} />
      <div className="grid gap-12 border-t border-ink pt-10 md:grid-cols-12">
        <div className="space-y-5 text-lg md:col-span-6">
          <p className="font-display text-2xl leading-snug font-medium tracking-[-0.01em]">{t.lead}</p>
          <p className="max-w-[60ch] text-stone">{t.body}</p>
          <p className="max-w-[60ch] text-stone">
            {t.teaching} {getSiteText(locale).education}.
          </p>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <h3 className="font-display text-xl font-bold">{t.community}</h3>
          <ol aria-label={t.community} className="mt-4">
            {getTimeline(locale).map((item) => (
              <li
                key={`${item.role}-${item.org}`}
                className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-rule py-4"
              >
                <span className="text-sm text-stone tabular-nums">{item.period}</span>
                <span>
                  <span className="block font-medium">{item.role}</span>
                  <span className="block text-stone">{item.org}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
