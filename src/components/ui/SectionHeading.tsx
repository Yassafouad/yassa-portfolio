import type { ReactNode } from "react";

interface Props {
  id: string;
  title: string;
  children?: ReactNode;
}

/** Section title with an optional one-line intro on the right. */
export function SectionHeading({ id, title, children }: Props) {
  return (
    <div className="grid gap-4 pb-10 md:grid-cols-12 md:items-end">
      <h2
        id={id}
        className="font-display text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[0.9] font-extrabold tracking-[-0.045em] md:col-span-7"
      >
        {title}
      </h2>
      {children ? <p className="max-w-[44ch] text-lg text-stone md:col-span-5">{children}</p> : null}
    </div>
  );
}
