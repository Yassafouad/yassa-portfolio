import "../../globals.css";
import { SiteShell, rootMetadata } from "@/components/layout/SiteShell";

export const metadata = rootMetadata("ar");

export default function ArabicLayout({ children }: LayoutProps<"/ar">) {
  return <SiteShell locale="ar">{children}</SiteShell>;
}
