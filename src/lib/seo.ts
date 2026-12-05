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

/**
 * The share card from src/app/opengraph-image.tsx. Pages sit under route groups
 * with their own root layouts, so the file-based image is not picked up there;
 * every page links it explicitly.
 */
export const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Yassa Fouad — Full-Stack Developer",
};
