import { site } from "@/content/site";
import { timeline } from "@/content/timeline";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-[90rem] px-5 pt-24 sm:px-8 md:pt-32">
      <SectionHeading id="about-title" title="About" />
      <div className="grid gap-12 border-t border-ink pt-10 md:grid-cols-12">
        <div className="space-y-5 text-lg md:col-span-6">
          <p className="font-display text-2xl leading-snug font-medium tracking-[-0.01em]">
            I&apos;m Yassa, a full-stack developer from Cairo. I like owning a product end to end: the database,
            the API, the interface and the last bit of polish.
          </p>
          <p className="max-w-[60ch] text-stone">
            I&apos;ve shipped campaign pages for travel brands in Saudi Arabia, an offline POS that runs a real phone
            shop, and 3D experiences that run smoothly in the browser. I work in React, Next.js, Node.js and
            TypeScript, and reach for Electron, Supabase, Stripe or Three.js when the job needs them.
          </p>
          <p className="max-w-[60ch] text-stone">
            Teaching is how I got good at explaining decisions. I&apos;ve taught web development and led technical
            teams in student communities since 2022. {site.education}.
          </p>
          <div className="pt-3">
            <Button href={site.cvUrl} variant="outline" external>
              Download CV
            </Button>
          </div>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <h3 className="font-display text-xl font-bold">Community & teaching</h3>
          <ol aria-label="Community & teaching" className="mt-4">
            {timeline.map((t) => (
              <li
                key={`${t.role}-${t.org}`}
                className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-rule py-4"
              >
                <span className="text-sm text-stone tabular-nums">{t.period}</span>
                <span>
                  <span className="block font-medium">{t.role}</span>
                  <span className="block text-stone">{t.org}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
