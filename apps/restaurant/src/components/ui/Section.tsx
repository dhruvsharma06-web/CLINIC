import type { ReactNode } from "react";

/** Section shell: big serif heading, optional one-line lead and a right-hand aside. */
export function Section({ id, title, lead, children, className = "", aside, wide = false }: { id: string; title: ReactNode; lead?: ReactNode; children: ReactNode; className?: string; aside?: ReactNode; wide?: boolean }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`scroll-mt-20 px-4 py-24 sm:px-8 sm:py-32 ${className}`}>
      <div className={`mx-auto ${wide ? "max-w-[90rem]" : "max-w-7xl"}`}>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div className="max-w-3xl">
            <h2 id={`${id}-h`} className="text-[clamp(3rem,8vw,6.25rem)]">
              {title}
            </h2>
            {lead && <p className="mt-5 max-w-xl text-lg text-wine-200 sm:text-xl">{lead}</p>}
          </div>
          {aside}
        </div>
        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  );
}
