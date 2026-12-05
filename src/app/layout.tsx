import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { fontVariables } from "./fonts";
import { siteUrl } from "@/lib/url";
import "./globals.css";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { site } from "@/content/site";
import { upwork } from "@/content/reviews";

const description =
  "Yassa Fouad is a full-stack developer in Cairo building fast web apps, e-commerce, desktop tools and 3D experiences for startups, agencies and businesses across the GCC.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Yassa Fouad — Full-Stack Developer",
    template: "%s — Yassa Fouad",
  },
  description,
  openGraph: {
    type: "website",
    siteName: "Yassa Fouad",
    title: "Yassa Fouad — Full-Stack Developer",
    description,
  },
  twitter: { card: "summary_large_image" },
};

/** Tells search engines who the site is about (schema.org Person). */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: siteUrl(),
  image: `${siteUrl()}/images/yassa.png`,
  address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
  sameAs: [site.linkedin, site.github, upwork.url],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontVariables} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFab />
        <Analytics />
      </body>
    </html>
  );
}
