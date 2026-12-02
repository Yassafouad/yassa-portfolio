"use client";

import Image from "next/image";
import { useState } from "react";

interface Props {
  src?: string;
  alt: string;
  title: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
}

/** 16:10 screenshot frame. Missing or broken images become a titled placeholder. */
export function ProjectImage({ src, alt, title, sizes = "(min-width: 1024px) 60vw, 100vw", className = "", priority }: Props) {
  const [failed, setFailed] = useState(false);
  const frame = `relative aspect-[16/10] w-full overflow-hidden bg-sand ${className}`;

  if (!src || failed) {
    return (
      <div role="img" aria-label={alt} className={`${frame} grid place-items-center`}>
        <span className="px-6 text-center font-display text-[clamp(1.5rem,4vw,3rem)] font-extrabold tracking-[-0.03em] text-gold-ink">
          {title}
        </span>
      </div>
    );
  }

  return (
    <div className={frame}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover object-top"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
