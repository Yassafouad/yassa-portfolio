import { site } from "@/content/site";

export function ProofStrip() {
  return (
    <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
      <ul
        aria-label="Highlights"
        className="grid border-y border-ink sm:grid-cols-2 lg:grid-cols-4"
      >
        {site.proof.map((fact) => (
          <li
            key={fact}
            className="border-rule px-1 py-5 font-display text-lg leading-snug font-medium not-last:border-b sm:px-5 sm:even:border-l lg:border-b-0 lg:not-first:border-l lg:first:pl-1"
          >
            {fact}
          </li>
        ))}
      </ul>
    </div>
  );
}
