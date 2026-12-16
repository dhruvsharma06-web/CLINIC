import { clinic } from "@/content/clinic";

/**
 * Wall-clock time at the clinic, as a Date whose local fields (getDay, getHours, ...)
 * read in the clinic's time zone, so "Open now" is right for visitors anywhere.
 */
export function clinicNow(d: Date = new Date()): Date {
  try {
    return new Date(d.toLocaleString("en-US", { timeZone: clinic.timeZone }));
  } catch {
    return d;
  }
}
