export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function dirOf(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

/**
 * English keeps the original URLs (/, /work/slug); Arabic lives under /ar.
 * `path` is the English path, starting with "/" (may include a #hash).
 */
export function localeHref(locale: Locale, path: string): string {
  if (locale === "en") return path;
  if (path === "/") return "/ar";
  if (path.startsWith("/#")) return `/ar${path.slice(1)}`;
  return `/ar${path}`;
}

/** The same page in the other language, from a pathname. */
export function switchLocalePath(pathname: string): { locale: Locale; href: string } {
  if (pathname === "/ar" || pathname.startsWith("/ar/")) {
    const rest = pathname.slice(3);
    return { locale: "en", href: rest === "" ? "/" : rest };
  }
  return { locale: "ar", href: localeHref("ar", pathname) };
}
