import { salon } from "@/content/salon";

/** Business time helpers. Everything is computed in the salon's zone (Asia/Kolkata), whatever the visitor's. */
export const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const toMin = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + (m || 0);
};
export const fmtMin = (mins: number) => `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
/** "13:30" → "1:30 pm" */
export const pretty = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h >= 12 ? "pm" : "am"}`;
};

type Parts = { y: number; m: number; d: number; dow: number; mins: number };
export function zoned(at: Date): Parts {
  const f = new Intl.DateTimeFormat("en-GB", { timeZone: salon.timeZone, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23", weekday: "short" });
  const p = Object.fromEntries(f.formatToParts(at).map((x) => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, dow: DAYS.indexOf(p.weekday as (typeof DAYS)[number]), mins: +p.hour * 60 + +p.minute };
}

/** Opening window for a weekday as minutes, or null when closed. */
export function windowFor(dow: number): [number, number] | null {
  const h = salon.hours.find((x) => x.day === DAYS[dow]);
  if (!h || h.hours === "Closed") return null;
  const [a, b] = h.hours.split("-");
  return [toMin(a), toMin(b)];
}

export const closedDays = salon.hours.filter((h) => h.hours === "Closed").map((h) => h.day);

export function openStatus(at: Date) {
  const z = zoned(at);
  const w = windowFor(z.dow);
  if (!w) return { open: false, label: `Closed today · ${closedDays.join(", ")} is our day off` };
  if (z.mins >= w[0] && z.mins < w[1]) return { open: true, label: `Open now · till ${pretty(fmtMin(w[1]))}` };
  if (z.mins < w[0]) return { open: false, label: `Opens today at ${pretty(fmtMin(w[0]))}` };
  return { open: false, label: "Closed for tonight" };
}

export type DayOption = { key: string; dow: number; wd: string; date: number; month: string; closed: boolean; today: boolean };
/** The next n days (today first) in salon time. */
export function nextDays(at: Date, n: number): DayOption[] {
  const z = zoned(at);
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(Date.UTC(z.y, z.m - 1, z.d + i));
    const dow = d.getUTCDay();
    const key = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
    return { key, dow, wd: DAYS[dow], date: d.getUTCDate(), month: MONTHS[d.getUTCMonth()], closed: !windowFor(dow), today: i === 0 };
  });
}

/** Start times on a day that fit the whole appointment before closing; today skips anything within 45 min. */
export function slotsFor(day: DayOption, totalMins: number, at: Date): string[] {
  const w = windowFor(day.dow);
  if (!w) return [];
  const step = salon.booking.stepMins;
  const need = Math.max(totalMins, step);
  const earliest = day.today ? Math.ceil((zoned(at).mins + 45) / step) * step : w[0];
  const out: string[] = [];
  for (let t = Math.max(w[0], earliest); t + need <= w[1]; t += step) out.push(fmtMin(t));
  return out;
}

/** Minute-resolution clock for useSyncExternalStore (null on the server). */
export const minuteNow = () => Math.floor(Date.now() / 60000);
export const subscribeMinute = (cb: () => void) => {
  const t = setInterval(cb, 30000);
  return () => clearInterval(t);
};
