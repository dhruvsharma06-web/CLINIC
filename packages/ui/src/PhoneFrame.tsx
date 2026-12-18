import type { ReactNode } from "react";

/** CSS phone mockup used by the showcase demo gallery. */
export function PhoneFrame({ children, className = "", label }: { children: ReactNode; className?: string; label?: string }) {
  return (
    <div
      className={`relative aspect-[9/19] rounded-[2.6rem] bg-neutral-950 p-2.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,.55)] ring-1 ring-white/10 ${className}`}
      aria-label={label}
      role={label ? "img" : undefined}
    >
      <div className="absolute left-1/2 top-3.5 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-neutral-950" aria-hidden />
      <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-white">{children}</div>
    </div>
  );
}
