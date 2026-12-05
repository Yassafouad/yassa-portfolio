"use client";

import { usePathname } from "next/navigation";
import { switchLocalePath } from "@/i18n/config";

interface Props {
  label: string;
  title: string;
  className?: string;
}

/**
 * Links to the same page in the other language. A plain <a>: each language
 * has its own root layout, so switching reloads the page anyway.
 */
export function LanguageSwitch({ label, title, className = "" }: Props) {
  const pathname = usePathname() ?? "/";
  const target = switchLocalePath(pathname);
  return (
    <a href={target.href} hrefLang={target.locale} lang={target.locale} title={title} className={className}>
      {label}
    </a>
  );
}
