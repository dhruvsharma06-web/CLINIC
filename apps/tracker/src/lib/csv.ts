/** CSV exports (UTF-8 with BOM so Excel shows ₹ and names correctly) and file download helpers. */
import { categoryName, kindName, methodName, packageName, planName, stageName, typeName } from "@/content/business";
import { moneyFor } from "./derive";
import type { Data } from "./types";

const cell = (v: string | number) => {
  const s = String(v);
  // Neutralise spreadsheet formulas, then quote.
  const safe = /^[=+\-@]/.test(s) ? `'${s}` : s;
  return /[",\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
};
const toCsv = (rows: (string | number)[][]) => "﻿" + rows.map((r) => r.map(cell).join(",")).join("\r\n");

export function clientsCsv(d: Data) {
  const head = ["Business", "Type", "Contact", "Phone", "Area", "Status", "Package", "Price", "Add-ons", "Add-ons total", "Paid", "Outstanding", "Start", "Preview", "Launch", "Live URL", "Domain", "Domain renewal", "Hosting renewal", "Plan", "Monthly fee", "Notes"];
  const rows = d.clients.map((c) => {
    const m = moneyFor(c, d.payments);
    return [
      c.name, typeName(c.type), c.contact, c.phone, c.area, stageName(c.status), packageName(c.packageId), c.price,
      c.addOns.map((a) => `${a.name} (${a.price})`).join("; "), c.addOns.reduce((a, x) => a + x.price, 0),
      m.paid, m.due, c.startDate, c.previewDate, c.launchDate, c.liveUrl, c.domain, c.domainRenewal, c.hostingRenewal,
      planName(c.plan), c.monthlyFee, c.notes,
    ];
  });
  return toCsv([head, ...rows]);
}

export function paymentsCsv(d: Data) {
  const name = new Map(d.clients.map((c) => [c.id, c.name]));
  const head = ["Date", "Client", "Amount", "Kind", "Method", "Note"];
  const rows = [...d.payments]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((p) => [p.date, name.get(p.clientId) ?? "", p.amount, kindName(p.kind), methodName(p.method), p.note]);
  return toCsv([head, ...rows]);
}

export function expensesCsv(d: Data) {
  const name = new Map(d.clients.map((c) => [c.id, c.name]));
  const head = ["Date", "Category", "Amount", "Client", "Note"];
  const rows = [...d.expenses]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((e) => [e.date, categoryName(e.category), e.amount, name.get(e.clientId) ?? "", e.note]);
  return toCsv([head, ...rows]);
}

export function download(filename: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
