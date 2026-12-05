import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { getServices } from "@/lib/content";
import { AudienceTabs } from "./AudienceTabs";

export function Services({ locale = "en" }: { locale?: Locale }) {
  const t = getDictionary(locale).services;
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="mx-auto max-w-[90rem] px-5 pt-24 sm:px-8 md:pt-32"
    >
      <SectionHeading id="services-title" title={t.title}>
        {t.intro}
      </SectionHeading>
      <AudienceTabs services={getServices(locale)} labels={t.tabs} tablistLabel={t.tablist} />
    </section>
  );
}
