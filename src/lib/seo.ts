import type { Metadata } from "next";
import { localeHref, type Locale } from "@/i18n/config";

/** Canonical URL for this language plus hreflang links to both versions. */
export function alternates(locale: Locale, path: string): Metadata["alternates"] {
  return {
    canonical: localeHref(locale, path),
    languages: {
      en: localeHref("en", path),
      ar: localeHref("ar", path),
      "x-default": localeHref("en", path),
    },
  };
}
