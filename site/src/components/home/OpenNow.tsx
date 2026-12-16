"use client";

import { useSyncExternalStore } from "react";
import { clinic, isPlaceholder } from "@/content/clinic";
import { clinicNow } from "@/lib/clinicTime";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

function toMin(hhmm: string) {
  const [h, m] = hhmm.trim().split(":").map(Number);
  return h * 60 + (m || 0);
}

/** Pure: is the clinic open at `d`, and what's the label? */
export function openStatus(at: Date): { open: boolean; label: string } {
  const d = clinicNow(at);
  const today = clinic.hours.find((h) => h.day === DAYS[d.getDay()]);
  if (!today || isPlaceholder(today.hours)) return { open: false, label: "See timings" };
  if (today.hours === "Closed") return { open: false, label: "Closed today" };
  const now = d.getHours() * 60 + d.getMinutes();
  const ranges = today.hours.split(",").map((r) => r.split(/[–-]/).map(toMin));
  const cur = ranges.find(([a, b]) => now >= a && now < b);
  if (cur) {
    const end = today.hours.split(",")[ranges.indexOf(cur)].split(/[–-]/)[1].trim();
    return { open: true, label: `Open now · until ${end}` };
  }
  const next = ranges.find(([a]) => now < a);
  if (next) {
    const start = today.hours.split(",")[ranges.indexOf(next)].split(/[–-]/)[0].trim();
    return { open: false, label: `Closed now · opens ${start}` };
  }
  return { open: false, label: "Closed for today" };
}

// Re-evaluate once a minute.
const subscribe = (cb: () => void) => {
  const t = setInterval(cb, 60_000);
  return () => clearInterval(t);
};
const minuteKey = () => Math.floor(Date.now() / 60_000);

/** Live open/closed pill. Server HTML shows a neutral label (no hydration mismatch). */
export function OpenNow({ className = "" }: { className?: string }) {
  const key = useSyncExternalStore(subscribe, minuteKey, () => -1);
  const s = key === -1 ? null : openStatus(new Date(key * 60_000));
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="relative flex size-2.5">
        {s?.open && <span className="ping-soft absolute inline-flex size-full rounded-full bg-emerald-500" />}
        <span className={`relative inline-flex size-2.5 rounded-full ${s?.open ? "bg-emerald-500" : "bg-ink-mute"}`} />
      </span>
      {s ? s.label : "Timings"}
    </span>
  );
}
