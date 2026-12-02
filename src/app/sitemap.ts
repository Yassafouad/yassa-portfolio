import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/projects";
import { siteUrl } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    ...getAllSlugs().map((slug) => ({
      url: `${base}/work/${slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
