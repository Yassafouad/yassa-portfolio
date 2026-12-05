import { site } from "@/content/site";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/icons";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";

export function WhatsAppFab({ locale = "en" }: { locale?: Locale }) {
  return (
    <ExternalLink
      href={site.whatsapp}
      aria-label={getDictionary(locale).fab}
      className="fixed end-5 bottom-5 z-50 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(0,0,0,0.25)] transition-transform hover:scale-105"
    >
      <Icon name="whatsapp" size={30} weight="fill" />
    </ExternalLink>
  );
}
