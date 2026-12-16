import { clinic, isPlaceholder } from "@/content/clinic";

export type Slot = "Morning" | "Afternoon" | "Evening";
export const SLOT_ORDER: Slot[] = ["Morning", "Afternoon", "Evening"];

export function toMin(hhmm: string) {
  const [h, m] = hhmm.trim().split(":").map(Number);
  return h * 60 + (m || 0);
}

/** Parse "09:00–13:00, 17:00–21:00" into labelled ranges. Closed/placeholder -> []. */
export function parseRanges(hours: string): { slot: Slot; text: string; start: number; end: number }[] {
  if (isPlaceholder(hours) || hours === "Closed") return [];
  return hours.split(",").flatMap((r) => {
    const [a, b] = r.split(/[–-]/);
    if (!a || !b) return [];
    const start = toMin(a);
    const end = toMin(b);
    if (Number.isNaN(start) || Number.isNaN(end)) return [];
    const slot: Slot = start < 12 * 60 ? "Morning" : start < 17 * 60 ? "Afternoon" : "Evening";
    return [{ slot, text: `${a.trim()}–${b.trim()}`, start, end }];
  });
}

export const openDays = clinic.hours.filter((h) => parseRanges(h.hours).length > 0);

export const availableSlots: Slot[] = SLOT_ORDER.filter((s) =>
  openDays.some((d) => parseRanges(d.hours).some((r) => r.slot === s)),
);

export function slotsForDay(day: string): Slot[] {
  const d = clinic.hours.find((h) => h.day === day);
  return d ? parseRanges(d.hours).map((r) => r.slot) : [];
}

export function slotRange(day: string, slot: Slot): string | null {
  const d = clinic.hours.find((h) => h.day === day);
  return d ? (parseRanges(d.hours).find((r) => r.slot === slot)?.text ?? null) : null;
}
