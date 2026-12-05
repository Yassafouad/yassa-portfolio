import Link from "next/link";
import { localeHref, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";

export function NotFoundContent({ locale = "en" }: { locale?: Locale }) {
  const t = getDictionary(locale).notFound;
  return (
    <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 md:py-36">
      <p className="font-display text-[clamp(6rem,22vw,18rem)] leading-[0.8] font-extrabold tracking-[-0.06em] text-gold-ink">
        404
      </p>
      <h1 className="mt-8 font-display text-4xl font-bold tracking-[-0.02em]">{t.title}</h1>
      <p className="mt-3 max-w-[48ch] text-lg text-stone">{t.body}</p>
      <Link href={localeHref(locale, "/")} className="link mt-8 inline-block text-lg font-medium text-gold-ink">
        {t.home}
      </Link>
    </div>
  );
}
