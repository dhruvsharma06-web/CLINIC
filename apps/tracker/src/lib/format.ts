/**
 * Money and date formatting. Every date in the app is a plain calendar day ("YYYY-MM-DD");
 * "today" is computed in Asia/Kolkata so the dashboard matches Dhruv's day wherever the browser is.
 */
import type { DateStr } from "./types";

export const TZ = "Asia/Kolkata";

export const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
export const num = (n: number) => Math.round(n).toLocaleString("en-IN");

/** ₹4.2L, ₹45k, ₹1.1Cr: Indian units for axes and compact tiles. */
export function inrCompact(n: number) {
  const a = Math.abs(n);
  const s = n < 0 ? "−" : "";
  const trim = (x: number) => (x >= 10 ? Math.round(x).toString() : x.toFixed(1).replace(/\.0$/, ""));
  if (a >= 1e7) return `${s}₹${trim(a / 1e7)}Cr`;
  if (a >= 1e5) return `${s}₹${trim(a / 1e5)}L`;
  if (a >= 1e3) return `${s}₹${trim(a / 1e3)}k`;
  return `${s}₹${Math.round(a)}`;
}

const ymd = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" });
export const todayIST = (): DateStr => ymd.format(new Date());

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
export function isDate(s: unknown): s is DateStr {
  if (typeof s !== "string" || !DATE_RE.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

const toUTC = (s: DateStr) => Date.parse(`${s}T00:00:00Z`);
const fromUTC = (t: number): DateStr => new Date(t).toISOString().slice(0, 10);
export const addDays = (s: DateStr, n: number) => fromUTC(toUTC(s) + n * 86400000);
export const daysBetween = (a: DateStr, b: DateStr) => Math.round((toUTC(b) - toUTC(a)) / 86400000);

export const monthKey = (s: DateStr) => s.slice(0, 7);
export function addMonths(key: string, n: number) {
  const [y, m] = key.split("-").map(Number);
  const t = y * 12 + (m - 1) + n;
  return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, "0")}`;
}

const dFmt = new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", day: "numeric", month: "short", year: "numeric" });
const dShort = new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", day: "numeric", month: "short" });
const mShort = new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", month: "short" });
const mLong = new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", month: "long", year: "numeric" });
const wd = new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" });

export const fmtDate = (s: DateStr) => (isDate(s) ? dFmt.format(toUTC(s)) : "—");
export const fmtDay = (s: DateStr) => (isDate(s) ? dShort.format(toUTC(s)) : "—");
export const fmtWeekday = (s: DateStr) => (isDate(s) ? wd.format(toUTC(s)) : "—");
export const fmtMonth = (key: string) => mShort.format(toUTC(`${key}-01`));
export const fmtMonthLong = (key: string) => mLong.format(toUTC(`${key}-01`));

/** "today", "in 3 days", "2 days ago". */
export function relDays(n: number) {
  if (n === 0) return "today";
  if (n === 1) return "tomorrow";
  if (n === -1) return "yesterday";
  return n > 0 ? `in ${n} days` : `${-n} days ago`;
}

/** Indian financial year (Apr–Mar) containing the date. */
export function fyOf(s: DateStr) {
  const y = Number(s.slice(0, 4));
  const start = Number(s.slice(5, 7)) >= 4 ? y : y - 1;
  return { start: `${start}-04-01`, end: `${start + 1}-03-31`, label: `FY ${String(start).slice(2)}–${String(start + 1).slice(2)}` };
}

/** Amount in words, Indian system, for receipts: 12500 → "Twelve thousand five hundred". */
export function inWords(n: number) {
  const ones = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  const two = (x: number) => (x < 20 ? ones[x] : `${tens[Math.floor(x / 10)]}${x % 10 ? ` ${ones[x % 10]}` : ""}`);
  const three = (x: number) => {
    const h = Math.floor(x / 100);
    const r = x % 100;
    return [h ? `${ones[h]} hundred` : "", r ? two(r) : ""].filter(Boolean).join(" ");
  };
  let x = Math.round(Math.abs(n));
  if (x === 0) return "Zero";
  const parts: string[] = [];
  const crore = Math.floor(x / 1e7); x %= 1e7;
  const lakh = Math.floor(x / 1e5); x %= 1e5;
  const thousand = Math.floor(x / 1e3); x %= 1e3;
  if (crore) parts.push(`${three(crore)} crore`);
  if (lakh) parts.push(`${two(lakh)} lakh`);
  if (thousand) parts.push(`${two(thousand)} thousand`);
  if (x) parts.push(three(x));
  const s = parts.join(" ");
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Digits only, with India's 91 added to a bare 10-digit mobile number. */
export function waDigits(phone: string) {
  const d = phone.replace(/\D/g, "");
  if (d.length === 10) return `91${d}`;
  if (d.length === 11 && d.startsWith("0")) return `91${d.slice(1)}`;
  return d;
}
