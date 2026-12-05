import type { Metadata } from "next";
import { WorkPage, workMetadata, workStaticParams } from "@/components/pages/WorkPage";

/** Every slug is prerendered; unknown ones are rejected by src/proxy.ts. */
export const instant = false;

export function generateStaticParams() {
  return workStaticParams();
}

export async function generateMetadata({ params }: PageProps<"/ar/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return workMetadata(slug, "ar");
}

export default async function Page({ params }: PageProps<"/ar/work/[slug]">) {
  const { slug } = await params;
  return <WorkPage slug={slug} locale="ar" />;
}
