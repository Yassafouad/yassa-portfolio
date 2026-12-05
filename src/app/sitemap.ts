import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/projects";
import { siteUrl } from "@/lib/url";
import { localeHref, locales } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const pages: { path: string; changeFrequency: "monthly" | "yearly"; priority: number }[] = [
    { path: "/", changeFrequency: "monthly", priority: 1 },
    ...getAllSlugs().map((slug) => ({ path: `/work/${slug}`, changeFrequency: "yearly" as const, priority: 0.8 })),
  ];
  const url = (path: string) => (path === "/" ? `${base}/` : `${base}${path}`);
  return locales.flatMap((locale) =>
    pages.map((p) => ({
      url: url(localeHref(locale, p.path)),
      changeFrequency: p.changeFrequency,
      priority: p.priority,
      alternates: {
        languages: { en: url(localeHref("en", p.path)), ar: url(localeHref("ar", p.path)) },
      },
    })),
  );
}
