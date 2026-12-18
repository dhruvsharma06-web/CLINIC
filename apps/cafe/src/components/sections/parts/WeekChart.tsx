"use client";
import { useSyncExternalStore } from "react";
import { cafe } from "@/content/cafe";
import { openStatus, todayName } from "@/lib/hours";

const toMin = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + (m || 0);
};

/** Snapshot is a stable string so useSyncExternalStore doesn't loop; server snapshot is null. */
function snap() {
  const now = new Date();
  const s = openStatus(now);
  return `${todayName(now)}|${s.open ? 1 : 0}|${s.label}`;
}
function subscribe(cb: () => void) {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
}
const serverSnap = () => null;

export function useNow() {
  const v = useSyncExternalStore(subscribe, snap, serverSnap);
  if (!v) return null;
  const [day, open, label] = v.split("|");
  return { day, open: open === "1", label };
}

export function OpenPill({ className = "" }: { className?: string }) {
  const now = useNow();
  return (
    <span
      aria-live="polite"
      className={`inline-flex min-h-9 items-center gap-2 rounded-full px-4 text-sm font-semibold ${now ? (now.open ? "bg-emerald-200 text-emerald-950" : "bg-bean-200 text-bean-900") : "bg-bean-200 text-bean-900"} ${className}`}
    >
      <span className={`size-2.5 rounded-full ${now?.open ? "bg-emerald-600" : "bg-bean-500"}`} aria-hidden />
      {now ? now.label : "Check today's hours below"}
    </span>
  );
}

export function WeekChart() {
  const now = useNow();
  return (
    <ul className="grid grid-cols-7 items-end gap-2 sm:gap-3" aria-label="Opening hours">
      {cafe.hours.map((h) => {
        const closed = h.hours === "Closed";
        const [a, b] = closed ? [0, 0] : h.hours.split("-").map(toMin);
        const hrs = (b - a) / 60;
        const pct = closed ? 8 : Math.round((hrs / 16) * 100);
        const today = now?.day === h.day;
        const [from, to] = closed ? ["", ""] : h.hours.split("-");
        return (
          <li key={h.day} className="flex flex-col items-center gap-2 text-center">
            <div className="flex h-40 w-full items-end">
              <div
                className={`w-full rounded-2xl transition-colors ${closed ? "bg-bean-200 ring-2 ring-dashed ring-bean-400" : today ? "bg-bean-950" : "bg-bean-400"}`}
                style={{ height: `${pct}%` }}
              />
            </div>
            <span className={`text-sm font-bold ${today ? "rounded-full bg-bean-950 px-2.5 py-0.5 text-bean-50" : "text-bean-900"}`}>{h.day}</span>
            <span className="text-[0.8rem] leading-tight text-bean-800 tabular-nums">{closed ? "Closed" : `${from}`}<br />{closed ? "" : to}</span>
          </li>
        );
      })}
    </ul>
  );
}
