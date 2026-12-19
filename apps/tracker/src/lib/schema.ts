/**
 * Schema version, migrations and validation for stored / imported data.
 * Everything read from localStorage or a backup file goes through `parseData`, which never trusts
 * its input: unknown fields are dropped, bad records are skipped and counted.
 */
import {
  businessTypes, expenseCategories, maintenancePlans, packages, paymentKinds, paymentMethods, stages, business,
} from "@/content/business";
import { isDate } from "./format";
import type { AddOn, Client, Data, Expense, Payment, Profile } from "./types";

export const SCHEMA_VERSION = 1 as const;

type Raw = Record<string, unknown>;
const isObj = (x: unknown): x is Raw => typeof x === "object" && x !== null && !Array.isArray(x);
const str = (x: unknown, max = 500) => (typeof x === "string" ? x.slice(0, max).trim() : "");
const money = (x: unknown) => {
  const n = typeof x === "string" ? Number(x) : x;
  return typeof n === "number" && Number.isFinite(n) && n >= 0 && n < 1e10 ? Math.round(n) : null;
};
const date = (x: unknown) => (isDate(x) ? x : "");
const oneOf = <T extends string>(list: readonly { id: T }[], x: unknown, fallback: T): T =>
  list.some((o) => o.id === x) ? (x as T) : fallback;
const stamp = (x: unknown) => (typeof x === "string" && !Number.isNaN(Date.parse(x)) ? x : new Date().toISOString());
const flag = (x: unknown) => (x === true ? { sample: true as const } : {});

export const defaultProfile = (): Profile => ({
  name: business.owner,
  brand: business.brand,
  phone: "",
  upi: "",
  signOff: business.signOff,
});

export const emptyData = (): Data => ({ v: SCHEMA_VERSION, clients: [], payments: [], expenses: [], profile: defaultProfile() });

function client(r: unknown): Client | null {
  if (!isObj(r)) return null;
  const id = str(r.id, 64);
  const name = str(r.name, 120);
  const price = money(r.price);
  if (!id || !name || price === null) return null;
  const pkgIds = [...packages.map((p) => ({ id: p.id as string })), { id: "custom" }];
  const addOns: AddOn[] = Array.isArray(r.addOns)
    ? r.addOns.flatMap((a): AddOn[] => {
        if (!isObj(a)) return [];
        const n = str(a.name, 80);
        const p = money(a.price);
        return n && p !== null ? [{ id: str(a.id, 64) || n, name: n, price: p }] : [];
      }).slice(0, 30)
    : [];
  return {
    id,
    name,
    type: oneOf(businessTypes, r.type, "other"),
    contact: str(r.contact, 120),
    phone: str(r.phone, 24),
    area: str(r.area, 120),
    packageId: oneOf(pkgIds, r.packageId, "custom") as Client["packageId"],
    price,
    addOns,
    startDate: date(r.startDate),
    previewDate: date(r.previewDate),
    launchDate: date(r.launchDate),
    liveUrl: /^https?:\/\//i.test(str(r.liveUrl)) ? str(r.liveUrl) : "",
    domain: str(r.domain, 120),
    domainRenewal: date(r.domainRenewal),
    hostingRenewal: date(r.hostingRenewal),
    plan: oneOf(maintenancePlans, r.plan, "none"),
    monthlyFee: money(r.monthlyFee) ?? 0,
    status: oneOf(stages, r.status, "lead"),
    notes: str(r.notes, 4000),
    createdAt: stamp(r.createdAt),
    updatedAt: stamp(r.updatedAt),
    ...flag(r.sample),
  };
}

function payment(r: unknown, clientIds: Set<string>): Payment | null {
  if (!isObj(r)) return null;
  const id = str(r.id, 64);
  const amount = money(r.amount);
  const clientId = str(r.clientId, 64);
  if (!id || !amount || !isDate(r.date) || !clientIds.has(clientId)) return null;
  return {
    id,
    date: r.date,
    clientId,
    amount,
    kind: oneOf(paymentKinds, r.kind, "advance"),
    method: oneOf(paymentMethods, r.method, "upi"),
    note: str(r.note, 300),
    createdAt: stamp(r.createdAt),
    ...flag(r.sample),
  };
}

function expense(r: unknown, clientIds: Set<string>): Expense | null {
  if (!isObj(r)) return null;
  const id = str(r.id, 64);
  const amount = money(r.amount);
  if (!id || !amount || !isDate(r.date)) return null;
  const clientId = str(r.clientId, 64);
  return {
    id,
    date: r.date,
    amount,
    category: oneOf(expenseCategories, r.category, "other"),
    clientId: clientIds.has(clientId) ? clientId : "",
    note: str(r.note, 300),
    createdAt: stamp(r.createdAt),
    ...flag(r.sample),
  };
}

function profile(r: unknown): Profile {
  const d = defaultProfile();
  if (!isObj(r)) return d;
  return {
    name: str(r.name, 80) || d.name,
    brand: str(r.brand, 120) || d.brand,
    phone: str(r.phone, 24),
    upi: str(r.upi, 80),
    signOff: str(r.signOff, 40) || d.signOff,
  };
}

/**
 * Migrations from older schema versions, keyed by the version they upgrade FROM.
 * v1 is the first release; add `1: (d) => ({ ...d, v: 2, … })` here when the shape changes.
 */
const MIGRATIONS: Record<number, (d: Raw) => Raw> = {};

export type ParseResult = { ok: true; data: Data; skipped: number } | { ok: false; error: string };

export function parseData(input: unknown): ParseResult {
  if (!isObj(input)) return { ok: false, error: "This file is not a Ledger backup." };
  let raw = input;
  let v = typeof raw.v === "number" ? raw.v : NaN;
  if (!Number.isInteger(v)) return { ok: false, error: "Backup has no schema version." };
  if (v > SCHEMA_VERSION) return { ok: false, error: `Backup is from a newer version (v${v}). Update the app first.` };
  while (v < SCHEMA_VERSION) {
    const step = MIGRATIONS[v];
    if (!step) return { ok: false, error: `Can't upgrade backup from v${v}.` };
    raw = step(raw);
    v = raw.v as number;
  }
  const rawClients = Array.isArray(raw.clients) ? raw.clients : [];
  const rawPayments = Array.isArray(raw.payments) ? raw.payments : [];
  const rawExpenses = Array.isArray(raw.expenses) ? raw.expenses : [];

  const seen = new Set<string>();
  const clients = rawClients.map(client).filter((c): c is Client => !!c && !seen.has(c.id) && !!seen.add(c.id));
  const ids = new Set(clients.map((c) => c.id));
  const pSeen = new Set<string>();
  const payments = rawPayments.map((p) => payment(p, ids)).filter((p): p is Payment => !!p && !pSeen.has(p.id) && !!pSeen.add(p.id));
  const eSeen = new Set<string>();
  const expenses = rawExpenses.map((e) => expense(e, ids)).filter((e): e is Expense => !!e && !eSeen.has(e.id) && !!eSeen.add(e.id));
  const skipped = rawClients.length - clients.length + rawPayments.length - payments.length + rawExpenses.length - expenses.length;
  return { ok: true, skipped, data: { v: SCHEMA_VERSION, clients, payments, expenses, profile: profile(raw.profile) } };
}
