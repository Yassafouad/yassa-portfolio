import "../globals.css";
import { SiteShell, rootMetadata } from "@/components/layout/SiteShell";

export const metadata = rootMetadata("en");

export default function EnglishLayout({ children }: LayoutProps<"/">) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
