import { reviews, upwork, type Review } from "@/content/reviews";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/i18n/config";
import { formatMonth, getDictionary } from "@/i18n/ui";

function Stars({ label, size = 18 }: { label: string; size?: number }) {
  return (
    <span role="img" aria-label={label} className="inline-flex gap-0.5 text-gold">
      {Array.from({ length: 5 }, (_, i) => (
        <Icon key={i} name="star" size={size} weight="fill" />
      ))}
    </span>
  );
}

function ReviewCard({ review, locale, featured = false }: { review: Review; locale: Locale; featured?: boolean }) {
  const t = getDictionary(locale).reviews;
  return (
    <figure
      className={`flex flex-col rounded-2xl border border-rule bg-white/50 p-6 ${
        featured ? "h-full sm:p-8" : ""
      }`}
    >
      <Stars label={t.rated(review.rating)} size={featured ? 20 : 16} />
      {/* Client words are quoted as written, in English. */}
      <blockquote
        lang="en"
        dir="ltr"
        className={`mt-4 flex-1 text-left ${
          featured
            ? "font-display text-[clamp(1.35rem,2.2vw,1.85rem)] leading-snug font-semibold tracking-[-0.015em]"
            : "leading-relaxed"
        }`}
      >
        <p>&ldquo;{review.quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-6 border-t border-rule pt-4 text-sm">
        <span lang="en" className="block font-medium">
          {review.project}
        </span>
        <span className="block text-stone">
          <span lang="en">{review.context}</span>
          {locale === "ar" ? "، " : ", "}
          {formatMonth(locale, review.date)}
        </span>
      </figcaption>
    </figure>
  );
}

export function Reviews({ locale = "en" }: { locale?: Locale }) {
  const t = getDictionary(locale).reviews;
  const [featured, ...rest] = reviews;
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="mx-auto max-w-[90rem] px-5 pt-24 sm:px-8 md:pt-32"
    >
      <SectionHeading id="reviews-title" title={t.title}>
        {t.intro}
        {t.quotesNote ? <span className="mt-2 block text-base">{t.quotesNote}</span> : null}
      </SectionHeading>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Score */}
        <aside
          aria-label={t.record}
          className="on-dark relative isolate flex flex-col overflow-hidden rounded-2xl bg-night p-8 text-paper lg:col-span-4"
        >
          <div aria-hidden="true" className="hero-light pointer-events-none absolute inset-0 -z-10" />
          <p className="flex items-end gap-4">
            <span className="font-display text-7xl leading-none font-extrabold tracking-[-0.04em]">
              {upwork.rating}
            </span>
            <span className="pb-1.5">
              <Stars label={t.rated(upwork.rating)} />
              <span className="mt-1 block text-sm text-paper/70">{t.count(upwork.reviewCount)}</span>
            </span>
          </p>
          <ul className="mt-8 space-y-3 border-t border-paper/15 pt-6">
            <li className="flex items-center gap-3">
              <Icon name="star" size={20} className="text-gold" />
              {t.jobSuccess(upwork.jobSuccess)}
            </li>
            <li className="flex items-center gap-3">
              <Icon name="briefcase" size={20} className="text-gold" />
              {t.jobs(upwork.jobs)}
            </li>
          </ul>
          <ExternalLink
            href={upwork.url}
            className="group mt-10 inline-flex items-center gap-2 self-start rounded-full bg-gold px-5 py-2.5 font-medium text-ink transition-colors hover:bg-paper lg:mt-auto"
          >
            {t.profile}
            <Icon
              name="arrow-up-right"
              size={18}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
            />
          </ExternalLink>
        </aside>

        {/* Quotes */}
        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
          <div className="sm:col-span-2 lg:col-span-3">
            <ReviewCard review={featured} locale={locale} featured />
          </div>
          {rest.map((r) => (
            <ReviewCard key={r.project} review={r} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}
