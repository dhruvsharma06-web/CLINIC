import { cafe } from "@/content/cafe";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const toMin = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + (m || 0);
};
/** Wall-clock time at the café, whatever the visitor's own time zone. */
export function cafeNow(d = new Date()) {
  try {
    return new Date(d.toLocaleString("en-US", { timeZone: cafe.timeZone }));
  } catch {
    return d;
  }
}
export function openStatus(at: Date) {
  const d = cafeNow(at);
  const today = cafe.hours.find((h) => h.day === DAYS[d.getDay()]);
  if (!today || today.hours === "Closed") return { open: false, label: "Closed today" };
  const [a, b] = today.hours.split("-").map(toMin);
  const now = d.getHours() * 60 + d.getMinutes();
  if (now >= a && now < b) return { open: true, label: `Open now · till ${today.hours.split("-")[1]}` };
  if (now < a) return { open: false, label: `Opens at ${today.hours.split("-")[0]}` };
  return { open: false, label: "Closed for tonight" };
}
export const todayName = (at: Date) => DAYS[cafeNow(at).getDay()];
