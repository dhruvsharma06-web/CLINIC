import type { ReactNode } from "react";

export function Section({ id, title, lead, children, className = "", aside }: { id: string; title: ReactNode; lead?: ReactNode; children: ReactNode; className?: string; aside?: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`scroll-mt-24 px-4 py-20 sm:px-8 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id={`${id}-h`} className="text-[clamp(3.2rem,10vw,8rem)]">
            {title}
          </h2>
          {aside}
        </div>
        {lead && <p className="mt-4 max-w-xl text-xl text-em-200">{lead}</p>}
        <div className="mt-10 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}
