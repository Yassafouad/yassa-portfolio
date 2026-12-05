import { Hero } from "@/components/sections/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { ClientWork } from "@/components/sections/ClientWork";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Lab } from "@/components/sections/Lab";
import { About } from "@/components/sections/About";
import { Reviews } from "@/components/sections/Reviews";
import { ContactCta } from "@/components/sections/ContactCta";
import type { Locale } from "@/i18n/config";

export function HomePage({ locale = "en" }: { locale?: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <ProofStrip locale={locale} />
      <SelectedWork locale={locale} />
      <ClientWork locale={locale} />
      <Services locale={locale} />
      <Process locale={locale} />
      <Lab locale={locale} />
      <About locale={locale} />
      <Reviews locale={locale} />
      <ContactCta locale={locale} />
    </>
  );
}
