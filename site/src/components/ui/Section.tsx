import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/**
 * Page section: consistent container + optional eyebrow, big serif heading and lead.
 * Put the italic accent word in the title as <em className="accent-word">…</em>.
 */
export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  className = "",
  align = "left",
}: {
  id: string;
  eyebrow?: string;
  title?: ReactNode;
  lead?: ReactNode;
  children: ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <section id={id} aria-labelledby={title ? `${id}-title` : undefined} className={`py-16 sm:py-24 ${className}`}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        {title && (
          <Reveal className={`mb-10 max-w-3xl sm:mb-14 ${align === "center" ? "mx-auto text-center" : ""}`}>
            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
            <h2 id={`${id}-title`} className="text-[2.6rem] text-ink sm:text-6xl lg:text-7xl">
              {title}
            </h2>
            {lead && <p className="mt-5 text-lg text-ink-soft sm:text-xl">{lead}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
