import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { arabicFontVariables } from "./fonts";

export const metadata: Metadata = {
  title: "404 — Page not found · الصفحة غير موجودة",
  robots: { index: false },
};

/**
 * Unmatched URLs. Each language has its own root layout, so this page carries
 * its own <html> and says it in both languages.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${arabicFontVariables} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <main className="mx-auto w-full max-w-[90rem] flex-1 px-5 py-24 sm:px-8 md:py-36">
          <p className="font-display text-[clamp(6rem,22vw,18rem)] leading-[0.8] font-extrabold tracking-[-0.06em] text-gold-ink">
            404
          </p>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <section>
              <h1 className="font-display text-4xl font-bold tracking-[-0.02em]">Page not found</h1>
              <p className="mt-3 max-w-[48ch] text-lg text-stone">
                This address doesn&apos;t match any page. The project may have moved, or the link has a typo.
              </p>
              <Link href="/" className="link mt-6 inline-block text-lg font-medium text-gold-ink">
                Back to the homepage
              </Link>
            </section>
            <section lang="ar" dir="rtl" className="arabic">
              <h2 className="font-display text-4xl font-bold">الصفحة غير موجودة</h2>
              <p className="mt-3 max-w-[48ch] text-lg text-stone">
                هذا العنوان لا يطابق أي صفحة. ربما نُقل المشروع، أو في الرابط خطأ.
              </p>
              <Link href="/ar" className="link mt-6 inline-block text-lg font-medium text-gold-ink">
                العودة إلى الصفحة الرئيسية
              </Link>
            </section>
          </div>
        </main>
      </body>
    </html>
  );
}
