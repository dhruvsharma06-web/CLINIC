"use client";
import { useNow } from "@/lib/clock";
import { openStatus } from "@/lib/hours";

/** Live open / closed pill in restaurant time. Reserves its space before the clock is known. */
export function OpenNow({ className = "" }: { className?: string }) {
  const now = useNow();
  const s = now ? openStatus(now) : null;
  return (
    <span className={`inline-flex min-h-9 items-center gap-2.5 rounded-full px-4 text-[0.95rem] font-medium ${s ? "" : "invisible"} ${className}`} aria-live="polite">
      <span className={`size-2 rounded-full ${s?.open ? "live-dot bg-wine-50" : "bg-wine-400"}`} aria-hidden />
      {s?.label ?? "Open now"}
    </span>
  );
}
