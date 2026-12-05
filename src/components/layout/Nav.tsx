import Link from "next/link";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { localeHref, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { getSiteText } from "@/lib/content";
import { LanguageSwitch } from "./LanguageSwitch";

export function Nav({ locale = "en" }: { locale?: Locale }) {
  const t = getDictionary(locale).nav;
  const links = [
    { label: t.work, href: "/#work" },
    { label: t.services, href: "/#services" },
    { label: t.about, href: "/#about" },
    { label: t.contact, href: "/#contact" },
  ];
  return (
    <header id="top" className="sticky top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur">
      <nav
        aria-label={t.label}
        className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-6 px-5 sm:px-8"
      >
        <Link
          href={localeHref(locale, "/")}
          aria-label={t.homeLabel}
          className="font-display text-xl font-extrabold tracking-tight"
        >
          {getSiteText(locale).name}
        </Link>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={localeHref(locale, l.href)} className="hover:text-gold-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4 sm:gap-5">
          <LanguageSwitch
            label={t.switchTo}
            title={t.switchLabel}
            className="text-sm font-medium underline-offset-4 hover:text-gold-ink hover:underline"
          />
          <Button href={site.whatsapp} external className="!px-5 !py-2 text-sm">
            {t.hire}
          </Button>
        </div>
      </nav>
    </header>
  );
}
