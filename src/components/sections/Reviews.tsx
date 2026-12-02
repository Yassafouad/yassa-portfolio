import { reviews, upwork, type Review } from "@/content/reviews";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";

function Stars({ rating, size = 18 }: { rating: number; size?: number }) {
  return (
    <span role="img" aria-label={`Rated ${rating} out of 5`} className="inline-flex gap-0.5 text-gold">
      {Array.from({ length: 5 }, (_, i) => (
        <Icon key={i} name="star" size={size} weight="fill" />
      ))}
    </span>
  );
}

function ReviewCard({ review, featured = false }: { review: Review; featured?: boolean }) {
  return (
    <figure
      className={`flex flex-col rounded-2xl border border-rule bg-white/50 p-6 ${
        featured ? "h-full sm:p-8" : ""
      }`}
    >
      <Stars rating={review.rating} size={featured ? 20 : 16} />
      <blockquote
        className={`mt-4 flex-1 ${
          featured
            ? "font-display text-[clamp(1.35rem,2.2vw,1.85rem)] leading-snug font-semibold tracking-[-0.015em]"
            : "leading-relaxed"
        }`}
      >
        <p>&ldquo;{review.quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-6 border-t border-rule pt-4 text-sm">
        <span className="block font-medium">{review.project}</span>
        <span className="block text-stone">
          {review.context}, {review.date}
        </span>
      </figcaption>
    </figure>
  );
}

export function Reviews() {
  const [featured, ...rest] = reviews;
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="mx-auto max-w-[90rem] px-5 pt-24 sm:px-8 md:pt-32"
    >
      <SectionHeading id="reviews-title" title="What clients say on Upwork">
        Reviews from clients I&apos;ve shipped work for, in their own words.
      </SectionHeading>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Score */}
        <aside
          aria-label="Upwork record"
          className="on-dark relative isolate flex flex-col overflow-hidden rounded-2xl bg-night p-8 text-paper lg:col-span-4"
        >
          <div aria-hidden="true" className="hero-light pointer-events-none absolute inset-0 -z-10" />
          <p className="flex items-end gap-4">
            <span className="font-display text-7xl leading-none font-extrabold tracking-[-0.04em]">
              {upwork.rating}
            </span>
            <span className="pb-1.5">
              <Stars rating={upwork.rating} />
              <span className="mt-1 block text-sm text-paper/70">{upwork.reviewCount} reviews</span>
            </span>
          </p>
          <ul className="mt-8 space-y-3 border-t border-paper/15 pt-6">
            <li className="flex items-center gap-3">
              <Icon name="star" size={20} className="text-gold" />
              {upwork.jobSuccess}% Job Success
            </li>
            <li className="flex items-center gap-3">
              <Icon name="briefcase" size={20} className="text-gold" />
              {upwork.jobs} jobs on Upwork
            </li>
          </ul>
          <ExternalLink
            href={upwork.url}
            className="group mt-10 inline-flex items-center gap-2 self-start rounded-full bg-gold px-5 py-2.5 font-medium text-ink transition-colors hover:bg-paper lg:mt-auto"
          >
            See my Upwork profile
            <Icon
              name="arrow-up-right"
              size={18}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </ExternalLink>
        </aside>

        {/* Quotes */}
        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
          <div className="sm:col-span-2 lg:col-span-3">
            <ReviewCard review={featured} featured />
          </div>
          {rest.map((r) => (
            <ReviewCard key={r.project} review={r} />
          ))}
        </div>
      </div>
    </section>
  );
}
