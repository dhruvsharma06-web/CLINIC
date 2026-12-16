import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Page section with a consistent container and an optional eyebrow + big serif heading. */
export function Section({
  id,
  eyebrow,
  title,
  children,
  className = "",
}: {
  id: string;
  eyebrow?: string;
  title?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={title ? `${id}-title` : undefined} className={`py-14 sm:py-20 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {title && (
          <Reveal className="mb-8 sm:mb-12">
            {eyebrow && (
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">{eyebrow}</p>
            )}
            <h2 id={`${id}-title`} className="text-4xl font-semibold text-ink sm:text-5xl lg:text-6xl">
              {title}
            </h2>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
