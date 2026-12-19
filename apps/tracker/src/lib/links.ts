/** Every outgoing link in the app is built here (WhatsApp via the shared builders). */
import { telLink, waLink } from "@demos/ui/links";
import { inr, fmtMonthLong, waDigits } from "./format";
import type { Client, Profile } from "./types";

export { extAttrs } from "@demos/ui/links";

export const canMessage = (c: Client) => waDigits(c.phone).length >= 11;
export const callHref = (c: Client) => telLink(c.phone);

const hi = (c: Client) => `Hi ${c.contact.trim() || "there"}`;

/** Polite reminder for an unpaid project balance. */
export function duesMessage(c: Client, amount: number, p: Profile) {
  return [
    `${hi(c)}, hope all is well at ${c.name}!`,
    `Just a gentle reminder that ${inr(amount)} is pending for the website work.`,
    p.upi ? `You can pay by UPI to ${p.upi} whenever convenient.` : "You can pay by UPI or bank transfer whenever convenient.",
    `Thank you! — ${p.signOff}`,
  ].join("\n");
}

/** Monthly maintenance reminder. */
export function maintenanceMessage(c: Client, monthKey: string, p: Profile) {
  return [
    `${hi(c)}, hope the website is working well for ${c.name}!`,
    `A gentle reminder for the ${fmtMonthLong(monthKey)} maintenance plan: ${inr(c.monthlyFee)}.`,
    p.upi ? `UPI: ${p.upi}.` : "",
    `Thank you! — ${p.signOff}`,
  ].filter(Boolean).join("\n");
}

/** Heads-up before a domain or hosting renewal. */
export function renewalMessage(c: Client, kind: "domain" | "hosting", dateLabel: string, p: Profile) {
  const what = kind === "domain" ? `the domain${c.domain ? ` ${c.domain}` : ""}` : "the website hosting";
  return [
    `${hi(c)}, a quick heads-up: ${what} for ${c.name} renews on ${dateLabel}.`,
    "I'll take care of it so the site stays live. Let me know if anything should change.",
    `— ${p.signOff}`,
  ].join("\n");
}

export const waHref = (c: Client, text: string) => waLink(waDigits(c.phone), text);
