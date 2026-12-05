import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { arabicFontVariables, fontVariables } from "@/app/fonts";
import { siteUrl } from "@/lib/url";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { WhatsAppFab } from "./WhatsAppFab";
import { site } from "@/content/site";
import { upwork } from "@/content/reviews";
import { dirOf, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { getSiteText } from "@/lib/content";
import { shareImage } from "@/lib/seo";

export function rootMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).meta;
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: t.title, template: t.titleTemplate },
    description: t.description,
    openGraph: {
      type: "website",
      siteName: getSiteText(locale).name,
      title: t.title,
      description: t.description,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", images: [shareImage.url] },
  };
}

/** Tells search engines who the site is about (schema.org Person). */
function personJsonLd(locale: Locale) {
  const text = getSiteText(locale);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: text.name,
    alternateName: locale === "ar" ? site.name : undefined,
    jobTitle: text.role,
    url: siteUrl(),
    image: `${siteUrl()}/images/yassa.png`,
    address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
    sameAs: [site.linkedin, site.github, upwork.url],
  };
}

/** The <html> document for one language. Each language has its own root layout. */
export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html
      lang={locale}
      dir={dirOf(locale)}
      className={`${locale === "ar" ? arabicFontVariables : fontVariables} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(locale)).replace(/</g, "\\u003c") }}
        />
        <Nav locale={locale} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} />
        <WhatsAppFab locale={locale} />
        <Analytics />
      </body>
    </html>
  );
}
