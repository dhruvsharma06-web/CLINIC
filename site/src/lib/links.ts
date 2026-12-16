/**
 * Button map (brief Part 1 "Buttons and links"). Every CTA on the site must use
 * these builders so numbers and messages live in one place.
 * Owner: lead architect.
 */
import { clinic, isPlaceholder } from "@/content/clinic";

export const BOOKING_MESSAGE =
  "Hi, I'd like to book an appointment. Name: ___ Problem: ___ Preferred time: ___";

const digitsOnly = (s: string) => s.replace(/\D/g, "");

/** wa.me link with a pre-filled message. Falls back to "#book" while the number is a placeholder. */
export function whatsappHref(message: string = BOOKING_MESSAGE): string {
  // Demo: open WhatsApp's own chat picker with the message filled in, never a real number.
  if (clinic.demo) return `https://wa.me/?text=${encodeURIComponent(message)}`;
  const n = clinic.contact.whatsapp;
  if (isPlaceholder(n)) return "#placeholder-whatsapp";
  return `https://wa.me/${digitsOnly(n)}?text=${encodeURIComponent(message)}`;
}

export function homeVisitHref(): string {
  return whatsappHref(
    "Hi, I'd like to book a home visit. Name: ___ Area: ___ Problem: ___ Preferred day/time: ___",
  );
}

/** Pre-filled message for a specific condition from the pain finder. */
export function conditionHref(condition: string): string {
  return whatsappHref(
    `Hi, I'd like to book an appointment for ${condition}. Name: ___ Preferred time: ___`,
  );
}

export function telHref(): string {
  const p = clinic.contact.phone;
  if (isPlaceholder(p)) return "#placeholder-phone";
  return `tel:+${digitsOnly(p)}`;
}

export function directionsHref(): string {
  const m = clinic.address.mapsUrl;
  return isPlaceholder(m) ? "#placeholder-maps" : m;
}

/** Returns the URL, or null if it is still a placeholder (caller hides the button). */
export function externalHref(url: string): string | null {
  return isPlaceholder(url) ? null : url;
}

/** Shared attrs for links that leave the site. Prefer extAttrs(href). */
export const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" } as const;

/** New-tab attrs only for real http(s) links — placeholder "#…" hrefs stay in-page. */
export function extAttrs(href: string) {
  return /^https?:\/\//.test(href) ? EXTERNAL : {};
}
