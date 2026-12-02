import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 md:py-36">
      <p className="font-display text-[clamp(6rem,22vw,18rem)] leading-[0.8] font-extrabold tracking-[-0.06em] text-gold-ink">
        404
      </p>
      <h1 className="mt-8 font-display text-4xl font-bold tracking-[-0.02em]">Page not found</h1>
      <p className="mt-3 max-w-[48ch] text-lg text-stone">
        This address doesn&apos;t match any page. The project may have moved, or the link has a typo.
      </p>
      <Link href="/" className="link mt-8 inline-block text-lg font-medium text-gold-ink">
        Back to the homepage
      </Link>
    </div>
  );
}
