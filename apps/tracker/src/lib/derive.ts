/**
 * Pure business maths on top of the stored data. No React, no storage: easy to reason about.
 *
 * Rules (also shown in the UI where they matter):
 * - Project value = agreed price + add-ons. Advance, final and add-on payments count toward it;
 *   maintenance payments are recurring income and do not.
 * - A client owes the balance once work is committed (Building, Live, Maintenance) or once they
 *   have paid anything, unless marked Lost.
 * - Pipeline value = project value of Lead, Call done and Free preview clients.
 * - Monthly recurring = maintenance fees of Live / Maintenance clients on a plan.
 */
import type { Stage } from "@/content/business";
import { addDays, addMonths, daysBetween, fyOf, monthKey } from "./format";
import type { Client, Data, DateStr, Expense, Payment } from "./types";

export const projectValue = (c: Client) => c.price + c.addOns.reduce((a, x) => a + x.price, 0);
export const isProjectPayment = (p: Payment) => p.kind !== "maintenance";

const COMMITTED: Stage[] = ["building", "live", "maintenance"];
const PIPELINE: Stage[] = ["lead", "call", "preview"];
const ACTIVE: Stage[] = ["preview", "building", "live", "maintenance"];
const RECURRING: Stage[] = ["live", "maintenance"];

export type Money = { value: number; paid: number; balance: number; owes: boolean; due: number; maintenancePaid: number };

export function moneyFor(c: Client, payments: Payment[]): Money {
  let paid = 0;
  let maintenancePaid = 0;
  for (const p of payments) {
    if (p.clientId !== c.id) continue;
    if (isProjectPayment(p)) paid += p.amount;
    else maintenancePaid += p.amount;
  }
  const value = projectValue(c);
  const balance = value - paid;
  const owes = c.status !== "lost" && (COMMITTED.includes(c.status) || paid > 0);
  return { value, paid, balance, owes, due: owes ? Math.max(0, balance) : 0, maintenancePaid };
}

export function moneyMap(d: Data) {
  return new Map(d.clients.map((c) => [c.id, moneyFor(c, d.payments)]));
}

const sum = <T>(list: T[], f: (x: T) => number) => list.reduce((a, x) => a + f(x), 0);
const inRange = (s: DateStr, from: DateStr, to: DateStr) => s >= from && s <= to;

export type MonthRow = { key: string; income: number; expenses: number; count: number };

export function months(d: Data, endKey: string, n = 12): MonthRow[] {
  const rows: MonthRow[] = Array.from({ length: n }, (_, i) => ({ key: addMonths(endKey, i - n + 1), income: 0, expenses: 0, count: 0 }));
  const idx = new Map(rows.map((r, i) => [r.key, i]));
  for (const p of d.payments) {
    const i = idx.get(monthKey(p.date));
    if (i !== undefined) {
      rows[i].income += p.amount;
      rows[i].count += 1;
    }
  }
  for (const e of d.expenses) {
    const i = idx.get(monthKey(e.date));
    if (i !== undefined) rows[i].expenses += e.amount;
  }
  return rows;
}

export function kpis(d: Data, today: DateStr) {
  const thisM = monthKey(today);
  const lastM = addMonths(thisM, -1);
  const fy = fyOf(today);
  const mm = moneyMap(d);
  const earnedIn = (key: string) => sum(d.payments.filter((p) => monthKey(p.date) === key), (p) => p.amount);
  const spentIn = (from: DateStr, to: DateStr) => sum(d.expenses.filter((e) => inRange(e.date, from, to)), (e) => e.amount);
  const fyIncome = sum(d.payments.filter((p) => inRange(p.date, fy.start, fy.end)), (p) => p.amount);
  const fyExpenses = spentIn(fy.start, fy.end);
  const thisMonth = earnedIn(thisM);
  const lastMonth = earnedIn(lastM);
  // Same point in last month, so a half-done month is compared fairly.
  const dayOfMonth = Number(today.slice(8, 10));
  const lastToDate = sum(
    d.payments.filter((p) => monthKey(p.date) === lastM && Number(p.date.slice(8, 10)) <= dayOfMonth),
    (p) => p.amount,
  );
  const active = d.clients.filter((c) => ACTIVE.includes(c.status));
  return {
    thisMonth,
    lastMonth,
    lastToDate,
    fy,
    fyIncome,
    fyExpenses,
    fyProfit: fyIncome - fyExpenses,
    outstanding: sum([...mm.values()], (m) => m.due),
    owingClients: [...mm.values()].filter((m) => m.due > 0).length,
    active: active.length,
    building: d.clients.filter((c) => c.status === "building" || c.status === "preview").length,
    live: d.clients.filter((c) => RECURRING.includes(c.status)).length,
    mrr: sum(d.clients.filter((c) => RECURRING.includes(c.status) && c.plan !== "none"), (c) => c.monthlyFee),
    onPlan: d.clients.filter((c) => RECURRING.includes(c.status) && c.plan !== "none" && c.monthlyFee > 0).length,
    pipeline: sum(d.clients.filter((c) => PIPELINE.includes(c.status)), projectValue),
    pipelineCount: d.clients.filter((c) => PIPELINE.includes(c.status)).length,
  };
}

export function incomeByType(d: Data, from: DateStr, to: DateStr) {
  const typeOf = new Map(d.clients.map((c) => [c.id, c.type]));
  const totals = new Map<string, number>();
  for (const p of d.payments) {
    if (!inRange(p.date, from, to)) continue;
    const t = typeOf.get(p.clientId) ?? "other";
    totals.set(t, (totals.get(t) ?? 0) + p.amount);
  }
  return [...totals.entries()].map(([type, amount]) => ({ type, amount })).sort((a, b) => b.amount - a.amount);
}

export type Renewal = { client: Client; kind: "domain" | "hosting"; date: DateStr; days: number };

export function renewals(d: Data, today: DateStr, within = 30, overdueFor = 60): Renewal[] {
  const out: Renewal[] = [];
  for (const c of d.clients) {
    if (c.status === "lost") continue;
    for (const kind of ["domain", "hosting"] as const) {
      const date = kind === "domain" ? c.domainRenewal : c.hostingRenewal;
      if (!date) continue;
      const days = daysBetween(today, date);
      if (days <= within && days >= -overdueFor) out.push({ client: c, kind, date, days });
    }
  }
  return out.sort((a, b) => a.days - b.days);
}

export type Milestone = { client: Client; kind: "preview" | "launch"; date: DateStr; days: number };

/** Previews and launches due in the next 7 days, plus missed ones (date passed, stage not reached). */
export function milestones(d: Data, today: DateStr, within = 7): Milestone[] {
  const out: Milestone[] = [];
  const end = addDays(today, within);
  for (const c of d.clients) {
    if (c.previewDate && ["lead", "call"].includes(c.status) && c.previewDate <= end) {
      out.push({ client: c, kind: "preview", date: c.previewDate, days: daysBetween(today, c.previewDate) });
    }
    if (c.launchDate && ["preview", "building"].includes(c.status) && c.launchDate <= end) {
      out.push({ client: c, kind: "launch", date: c.launchDate, days: daysBetween(today, c.launchDate) });
    }
  }
  return out.filter((m) => m.days >= -30).sort((a, b) => a.days - b.days);
}

/** Clients on a maintenance plan with no maintenance payment logged this month. */
export function maintenanceDue(d: Data, today: DateStr) {
  const key = monthKey(today);
  return d.clients
    .filter((c) => RECURRING.includes(c.status) && c.plan !== "none" && c.monthlyFee > 0)
    .map((c) => {
      const paidThisMonth = d.payments.some((p) => p.clientId === c.id && p.kind === "maintenance" && monthKey(p.date) === key);
      const last = d.payments
        .filter((p) => p.clientId === c.id && p.kind === "maintenance")
        .reduce<DateStr>((a, p) => (p.date > a ? p.date : a), "");
      return { client: c, paidThisMonth, last };
    })
    .sort((a, b) => Number(a.paidThisMonth) - Number(b.paidThisMonth) || b.client.monthlyFee - a.client.monthlyFee);
}

export function dues(d: Data) {
  const mm = moneyMap(d);
  return d.clients
    .map((c) => ({ client: c, money: mm.get(c.id)! }))
    .filter((x) => x.money.due > 0)
    .sort((a, b) => b.money.due - a.money.due);
}

/** Receipt number: R-<FY start>-<n>, n = position of the payment among that FY's payments. */
export function receiptNo(p: Payment, all: Payment[]) {
  const fy = fyOf(p.date);
  const list = all
    .filter((x) => inRange(x.date, fy.start, fy.end))
    .sort((a, b) => a.date.localeCompare(b.date) || a.createdAt.localeCompare(b.createdAt));
  const n = list.findIndex((x) => x.id === p.id) + 1;
  return `R-${fy.start.slice(2, 4)}${fy.end.slice(2, 4)}-${String(n).padStart(3, "0")}`;
}

export const totalOf = (list: (Payment | Expense)[]) => sum(list, (x) => x.amount);
