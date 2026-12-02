import { processSteps } from "@/content/services";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="mx-auto max-w-[90rem] px-5 pt-24 sm:px-8 md:pt-32"
    >
      <SectionHeading id="process-title" title="How a project runs">
        Clear steps, a live preview link from week one, and no surprises at the end.
      </SectionHeading>
      <ol aria-label="How we work together" className="grid gap-px bg-ink sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, i) => (
          <li key={step.title} className="bg-paper py-6 pr-6 sm:p-6 lg:first:pl-0">
            <span aria-hidden="true" className="font-display text-6xl font-extrabold tracking-[-0.05em] text-gold-ink">
              {i + 1}
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em]">{step.title}</h3>
            <p className="mt-2 max-w-[32ch] text-stone">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
