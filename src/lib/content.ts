import { site } from "@/content/site";
import { processSteps, services } from "@/content/services";
import { timeline } from "@/content/timeline";
import { processAr, servicesAr, siteAr, timelineAr } from "@/content/ar";
import type { Service, TimelineItem } from "@/content/types";
import type { Locale } from "@/i18n/config";

/** The site's wording in one language; links and numbers stay shared. */
export function getSiteText(locale: Locale) {
  if (locale === "en") {
    return {
      name: site.name,
      role: site.role,
      location: site.location,
      availability: site.availability,
      headline: site.headline,
      buildWords: [...site.buildWords],
      heroShowcase: site.heroShowcase.map((s) => ({ ...s })),
      subline: site.subline,
      proof: [...site.proof],
      education: site.education,
    };
  }
  return {
    name: siteAr.name,
    role: siteAr.role,
    location: siteAr.location,
    availability: siteAr.availability,
    headline: siteAr.headline,
    buildWords: siteAr.buildWords,
    heroShowcase: site.heroShowcase.map((s) => ({ ...s, caption: siteAr.heroCaptions[s.slug] ?? s.caption })),
    subline: siteAr.subline,
    proof: siteAr.proof,
    education: siteAr.education,
  };
}

export function getServices(locale: Locale): Service[] {
  if (locale === "en") return services;
  return services.map((s, i) => ({ ...s, ...servicesAr[i] }));
}

export function getProcessSteps(locale: Locale): { title: string; text: string }[] {
  return locale === "en" ? [...processSteps] : processAr;
}

export function getTimeline(locale: Locale): TimelineItem[] {
  return locale === "en" ? timeline : timelineAr;
}
