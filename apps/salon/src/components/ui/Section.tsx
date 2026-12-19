import type { ReactNode } from "react";
import { Reveal } from "@demos/ui/Reveal";

/** Heading with a masked line rise. Pass lines as an array to control breaks. */
export function Title({ id, lines, className = "", as: Tag = "h2" }: { id?: string; lines: ReactNode[]; className?: string; as?: "h2" | "h3" }) {
  return (
    <Reveal className="mask">
      <Tag id={id} className={className}>
        {lines.map((l, i) => (
          <span key={i} className="ln">
            <span style={{ "--i": i } as React.CSSProperties}>{l}</span>
          </span>
        ))}
      </Tag>
    </Reveal>
  );
}

export function Section({ id, lines, lead, children, className = "", aside, tone = "" }: { id: string; lines: ReactNode[]; lead?: ReactNode; children: ReactNode; className?: string; aside?: ReactNode; tone?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`scroll-mt-20 px-4 py-20 sm:px-8 sm:py-24 lg:py-[7.5rem] ${tone} ${className}`}>
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-x-12 gap-y-5 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
          <Title id={`${id}-h`} lines={lines} className="text-[clamp(2.9rem,8.4vw,6.25rem)]" />
          {(lead || aside) && (
            <Reveal delay={0.12} className="flex flex-col items-start gap-4 lg:pb-[0.6em]">
              {lead && <p className="max-w-xl text-lg text-blush-800 sm:text-xl">{lead}</p>}
              {aside}
            </Reveal>
          )}
        </div>
        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  );
}
