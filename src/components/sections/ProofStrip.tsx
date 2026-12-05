import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { getSiteText } from "@/lib/content";

export function ProofStrip({ locale = "en" }: { locale?: Locale }) {
  return (
    <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
      <ul
        aria-label={getDictionary(locale).proofLabel}
        className="grid border-y border-ink sm:grid-cols-2 lg:grid-cols-4"
      >
        {getSiteText(locale).proof.map((fact) => (
          <li
            key={fact}
            className="border-rule px-1 py-5 font-display text-lg leading-snug font-medium not-last:border-b sm:px-5 sm:even:border-s lg:border-b-0 lg:not-first:border-s lg:first:ps-1"
          >
            {fact}
          </li>
        ))}
      </ul>
    </div>
  );
}
