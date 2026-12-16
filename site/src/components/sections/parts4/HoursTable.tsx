"use client";

import { useSyncExternalStore } from "react";
import { clinic } from "@/content/clinic";
import { T } from "@/components/ui/Ph";

const JS_DAY_TO_KEY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

const subscribe = () => () => {};

/** Client island: highlights today's row after mount (avoids hydration mismatch). */
export function HoursTable() {
  // Server snapshot is null, so hydration matches; the client value applies right after.
  const today = useSyncExternalStore(
    subscribe,
    () => JS_DAY_TO_KEY[new Date().getDay()],
    () => null,
  );

  return (
    <table className="w-full border-separate border-spacing-y-1 text-left text-base">
      <caption className="sr-only">Clinic opening hours</caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">Day</th>
          <th scope="col">Hours</th>
        </tr>
      </thead>
      <tbody>
        {clinic.hours.map((d) => {
          const isToday = d.day === today;
          return (
            <tr key={d.day} aria-current={isToday ? "date" : undefined}>
              <th
                scope="row"
                className={`rounded-l-xl px-3 py-2 font-semibold ${isToday ? "bg-brand-700 text-white" : "text-brand-900"}`}
              >
                {d.day}
                {isToday && <span className="ml-2 text-sm font-medium opacity-90">Today</span>}
              </th>
              <td className={`rounded-r-xl px-3 py-2 ${isToday ? "bg-brand-700 font-semibold text-white" : ""}`}>
                {isToday ? d.hours : <T v={d.hours} />}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
