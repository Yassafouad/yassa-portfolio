import type { Metadata } from "next";
import { HomePage } from "@/components/pages/HomePage";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = { alternates: alternates("en", "/") };

export default function Home() {
  return <HomePage locale="en" />;
}
