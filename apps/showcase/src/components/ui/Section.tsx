import type { ReactNode } from "react";

/** Section shell: big heading, optional one-line lead. */
export function Section({ id, title, lead, children, className = "", dark = false }: { id: string; title: ReactNode; lead?: ReactNode; children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`scroll-mt-24 px-4 py-20 sm:px-8 sm:py-28 ${dark ? "bg-v-950 text-white" : ""} ${className}`}>
      <div className="mx-auto max-w-7xl">
        <h2 id={`${id}-h`} className="max-w-4xl text-[clamp(2.6rem,7vw,5.5rem)]">
          {title}
        </h2>
        {lead && <p className={`mt-4 max-w-xl text-xl ${dark ? "text-v-200" : "text-v-800"}`}>{lead}</p>}
        <div className="mt-10 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}
