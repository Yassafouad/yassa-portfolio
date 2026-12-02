import Link from "next/link";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function Nav() {
  return (
    <header id="top" className="sticky top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-6 px-5 sm:px-8"
      >
        <Link
          href="/"
          aria-label="Yassa Fouad, home"
          className="font-display text-xl font-extrabold tracking-tight"
        >
          Yassa Fouad
        </Link>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-gold-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <Button href={site.whatsapp} external className="!px-5 !py-2 text-sm">
          Hire me
        </Button>
      </nav>
    </header>
  );
}
