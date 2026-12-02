import type { Metadata } from "next";
import { fontVariables } from "./fonts";
import { siteUrl } from "@/lib/url";
import "./globals.css";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";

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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontVariables} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
