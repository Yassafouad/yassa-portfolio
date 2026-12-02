import { services } from "@/content/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AudienceTabs } from "./AudienceTabs";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="mx-auto max-w-[90rem] px-5 pt-24 sm:px-8 md:pt-32"
    >
      <SectionHeading id="services-title" title="What I can build for you">
        Pick who you are and see where I can help first.
      </SectionHeading>
      <AudienceTabs services={services} />
    </section>
  );
}
