import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { upwork } from "@/content/reviews";
import { getProjects } from "@/lib/projects";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon, type IconName } from "@/components/ui/icons";

const explore = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Lab", href: "/#lab" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

const connect: { label: string; href: string; icon: IconName; external: boolean }[] = [
  { label: "GitHub", href: site.github, icon: "github", external: true },
  { label: "LinkedIn", href: site.linkedin, icon: "linkedin", external: true },
  { label: "Upwork", href: upwork.url, icon: "briefcase", external: true },
  { label: "WhatsApp", href: site.whatsapp, icon: "whatsapp", external: true },
  { label: "Email", href: `mailto:${site.email}`, icon: "email", external: false },
];

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-medium text-paper/50">{title}</h2>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}

const linkCls = "transition-colors hover:text-gold";

export function Footer() {
  const caseStudies = [...getProjects("case-study"), ...getProjects("client")];
  return (
    <footer className="on-dark border-t border-paper/10 bg-night text-paper">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 py-16 sm:px-8 md:grid-cols-12">
        {/* Identity */}
        <div className="md:col-span-4">
          <Link href="/" className="font-display text-3xl font-extrabold tracking-[-0.03em]">
            {site.name}
          </Link>
          <p className="mt-3 max-w-[34ch] text-paper/70">
            Full-stack developer building web apps, desktop tools and 3D experiences.
          </p>
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-paper/70">
            <span className="size-2 rounded-full bg-[#5CFF9D]" aria-hidden="true" />
            {site.availability}
          </p>
          <p className="mt-2 flex items-center gap-2 text-sm text-paper/70">
            <Icon name="pin" size={16} />
            {site.location} · GMT+2
          </p>
        </div>

        {/* Links */}
        <nav aria-label="Footer" className="grid gap-10 sm:grid-cols-3 md:col-span-8 lg:col-span-7 lg:col-start-6">
          <Column title="Explore">
            {explore.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={linkCls}>
                  {l.label}
                </a>
              </li>
            ))}
          </Column>

          <Column title="Case studies">
            {caseStudies.map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} className={linkCls}>
                  {p.navLabel ?? (p.client && site.showClientNames ? p.client : p.title)}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Connect">
            {connect.map((c) => {
              const inner = (
                <>
                  <Icon name={c.icon} size={18} className="text-gold" />
                  {c.label}
                </>
              );
              return (
                <li key={c.label}>
                  {c.external ? (
                    <ExternalLink href={c.href} className={`inline-flex items-center gap-2.5 ${linkCls}`}>
                      {inner}
                    </ExternalLink>
                  ) : (
                    <a href={c.href} className={`inline-flex items-center gap-2.5 ${linkCls}`}>
                      {inner}
                    </a>
                  )}
                </li>
              );
            })}
            <li className="pt-2">
              <ExternalLink
                href={site.cvUrl}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-paper/25 px-4 py-2 text-sm transition-colors hover:border-gold hover:text-gold"
              >
                <Icon name="download" size={16} />
                Download CV
              </ExternalLink>
            </li>
          </Column>
        </nav>
      </div>

      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-[90rem] flex-col gap-3 px-5 py-6 text-sm text-paper/50 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:pr-28">
          <p>
            © {site.copyrightYear} {site.name}. Built with Next.js and Tailwind CSS.
          </p>
          <a href="#top" className="inline-flex items-center gap-2 self-start transition-colors hover:text-gold sm:self-auto">
            Back to top
            <Icon name="arrow-up" size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
