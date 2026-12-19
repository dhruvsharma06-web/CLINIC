import { restaurant } from "@/content/restaurant";

export const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
export type Day = (typeof DAYS)[number];

export const toMin = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + (m || 0);
};
/** "19:30" -> "7:30 pm" */
export const ampm = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h >= 12 && h < 24 ? "pm" : "am"}`;
};
export const fromMin = (n: number) => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;

/** Service windows for a weekday, as [open, close] minute pairs. */
export function ranges(day: Day): [number, number][] {
  const h = restaurant.hours.find((x) => x.day === day)?.hours as string | undefined;
  if (!h || h === "Closed") return [];
  return h.split(",").map((r) => {
    const [a, b] = r.trim().split("-");
    return [toMin(a), toMin(b)];
  });
}
export const prettyRanges = (day: Day) =>
  ranges(day)
    .map(([a, b]) => `${ampm(fromMin(a))} – ${ampm(fromMin(b === 1439 ? 1440 : b))}`.replace("12 am", "midnight"))
    .join(", ");

/** Wall-clock time at the restaurant (Asia/Kolkata), whatever the visitor's time zone. */
export function placeNow(d = new Date()) {
  try {
    return new Date(d.toLocaleString("en-US", { timeZone: restaurant.timeZone }));
  } catch {
    return d;
  }
}

export function openStatus(at: Date) {
  const d = placeNow(at);
  const day = DAYS[d.getDay()];
  const now = d.getHours() * 60 + d.getMinutes();
  const rs = ranges(day);
  const cur = rs.find(([a, b]) => now >= a && now < b);
  if (cur) return { open: true, label: `Open now · till ${ampm(fromMin(cur[1] === 1439 ? 1440 : cur[1])).replace("12 am", "midnight")}` };
  const next = rs.find(([a]) => now < a);
  if (next) return { open: false, label: `Closed now · opens ${ampm(fromMin(next[0]))}` };
  return { open: false, label: "Closed for tonight" };
}
export const todayName = (at: Date) => DAYS[placeNow(at).getDay()];

/** Bookable time slots for a given date (in restaurant time). */
export function slotsFor(date: Date, now: Date) {
  const { slotEvery, lastSeating, leadMinutes } = restaurant.reserve;
  const day = DAYS[date.getDay()];
  const sameDay = date.toDateString() === now.toDateString();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const out: { value: string; label: string; service: "Lunch" | "Dinner" }[] = [];
  for (const [a, b] of ranges(day)) {
    for (let t = a; t <= b - lastSeating; t += slotEvery) {
      if (sameDay && t < nowMin + leadMinutes) continue;
      out.push({ value: fromMin(t), label: ampm(fromMin(t)), service: a < 17 * 60 ? "Lunch" : "Dinner" });
    }
  }
  return out;
}
