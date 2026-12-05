import { NextResponse, type NextRequest } from "next/server";
import { getAllSlugs } from "@/lib/projects";

/**
 * Unknown /work/<slug> (or /ar/work/<slug>) URLs would otherwise stream the
 * not-found UI with a 200 status (Cache Components). Rewriting to an unmatched
 * path returns a real 404.
 */
export function proxy(request: NextRequest) {
  const parts = request.nextUrl.pathname.split("/");
  const slug = (parts[1] === "ar" ? parts[3] : parts[2]) ?? "";
  if (getAllSlugs().includes(slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/_missing", request.url));
}

export const config = {
  matcher: ["/work/:slug", "/ar/work/:slug"],
};
