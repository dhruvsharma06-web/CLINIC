"use client";

import { clinicNow } from "@/lib/clinicTime";
import { useSyncExternalStore } from "react";
import { clinic } from "@/content/clinic";
import { OpenNow } from "@/components/home/OpenNow";
import { T } from "@/components/ui/Ph";
import { parseRanges } from "./hours";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const subscribe = (cb: () => void) => {
  const t = setInterval(cb, 60_000);
  return () => clearInterval(t);
};
const minuteKey = () => Math.floor(Date.now() / 60_000);
const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export function Timings() {
  const key = useSyncExternalStore(subscribe, minuteKey, () => -1);
  const now = key === -1 ? null : clinicNow(new Date(key * 60_000));
  const today = now ? DAYS[now.getDay()] : null;
  const todayHours = clinic.hours.find((h) => h.day === today);
  const ranges = todayHours ? parseRanges(todayHours.hours) : [];
  const start = ranges.length ? Math.min(...ranges.map((r) => r.start)) : 0;
  const end = ranges.length ? Math.max(...ranges.map((r) => r.end)) : 0;
  const span = Math.max(end - start, 1);
  const nowMin = now ? now.getHours() * 60 + now.getMinutes() : 0;
  const pos = Math.min(100, Math.max(0, ((nowMin - start) / span) * 100));
  const showBar = now !== null && ranges.length > 0;

  return (
    <div>
      <style>{`
        @keyframes vt-slide { from { left: 0; } }
        .vt-now { animation: vt-slide 1.6s cubic-bezier(.22,1,.36,1) both; }
        @media (prefers-reduced-motion: reduce) { .vt-now { animation: none; } }
      `}</style>
      <div className="mb-4 text-base font-semibold text-ink"><OpenNow /></div>

      {showBar && (
        <div className="mb-5" aria-hidden>
          <div className="relative h-3 rounded-full bg-brand-100">
            {ranges.map((r) => (
              <span key={r.text} className="absolute inset-y-0 rounded-full bg-brand-400/70" style={{ left: `${((r.start - start) / span) * 100}%`, width: `${((r.end - r.start) / span) * 100}%` }} />
            ))}
            <span className="vt-now absolute top-1/2 z-10 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-700 ring-4 ring-white" style={{ left: `${pos}%` }} />
          </div>
          <div className="mt-2 flex justify-between text-xs text-ink-mute">
            <span>{fmt(start)}</span>
            <span>Now in today&apos;s hours</span>
            <span>{fmt(end)}</span>
          </div>
        </div>
      )}

      <table className="w-full text-left text-base">
        <caption className="sr-only">Opening hours by day</caption>
        <tbody>
          {clinic.hours.map((h) => {
            const isToday = h.day === today;
            return (
              <tr key={h.day} className={`border-b border-line last:border-0 ${isToday ? "bg-brand-100" : ""}`}>
                <th scope="row" className={`rounded-l-xl px-3 py-3 font-semibold ${isToday ? "text-brand-800" : "text-ink"}`}>
                  {h.day}
                  {isToday && <span className="ml-2 rounded-full bg-brand-700 px-2 py-0.5 align-middle text-xs font-semibold text-white">Today</span>}
                </th>
                <td className={`rounded-r-xl px-3 py-3 text-right ${h.hours === "Closed" ? "text-ink-mute" : "text-ink"}`}>
                  <T v={h.hours} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
