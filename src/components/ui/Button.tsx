import Link from "next/link";
import type { ReactNode } from "react";
import { ExternalLink } from "./ExternalLink";

type Variant = "solid" | "outline" | "inverse" | "gold" | "ghost-light";

const styles: Record<Variant, string> = {
  solid: "bg-ink text-paper hover:bg-gold-ink",
  outline: "border-2 border-current text-current hover:bg-ink hover:text-paper hover:border-ink",
  inverse: "bg-paper text-ink hover:bg-ink hover:text-paper",
  gold: "bg-gold text-ink hover:bg-paper",
  "ghost-light": "border-2 border-paper/35 text-paper hover:border-gold hover:text-gold",
};

interface Props {
  href: string;
  variant?: Variant;
  external?: boolean;
  children: ReactNode;
  className?: string;
}

export function Button({ href, variant = "solid", external, children, className = "" }: Props) {
  const cls = `inline-flex items-center justify-center rounded-full px-6 py-3 font-medium transition-colors duration-150 ${styles[variant]} ${className}`;
  if (external) {
    return (
      <ExternalLink href={href} className={cls}>
        {children}
      </ExternalLink>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
