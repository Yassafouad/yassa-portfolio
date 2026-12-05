import type { Metadata } from "next";
import { HomePage } from "@/components/pages/HomePage";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = { alternates: alternates("ar", "/") };

export default function ArabicHome() {
  return <HomePage locale="ar" />;
}
