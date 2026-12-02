import { site } from "@/content/site";
import { ExternalLink } from "@/components/ui/ExternalLink";

export function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-4 px-5 py-8 text-sm text-stone sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {site.name}. Built in {site.location}.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <ExternalLink href={site.github} className="link hover:text-ink">
              GitHub
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={site.linkedin} className="link hover:text-ink">
              LinkedIn
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={site.whatsapp} className="link hover:text-ink">
              WhatsApp
            </ExternalLink>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="link hover:text-ink">
              {site.email}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
