import type { Metadata } from "next";
import { WorkPage, workMetadata, workStaticParams } from "@/components/pages/WorkPage";

/** Every slug is prerendered; unknown ones are rejected by src/proxy.ts. */
export const instant = false;

export function generateStaticParams() {
  return workStaticParams();
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return workMetadata(slug, "en");
}

export default async function Page({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  return <WorkPage slug={slug} locale="en" />;
}
