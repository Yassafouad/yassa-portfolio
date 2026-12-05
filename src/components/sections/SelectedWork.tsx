import { getProjects } from "@/lib/projects";
import { ProjectRow } from "@/components/project/ProjectRow";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SelectedWork() {
  const projects = getProjects("case-study");
  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-[90rem] px-5 pt-24 sm:px-8 md:pt-32">
      <SectionHeading id="work-title" title="Selected work">
        A desktop app running in a real shop, three Arabic and English products for clinics and cafés, a storefront with Stripe checkout, and two 3D products built from scratch.
      </SectionHeading>
      {projects.map((p, i) => (
        <ProjectRow key={p.slug} project={p} flip={i % 2 === 1} />
      ))}
    </section>
  );
}
