"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { categoryName, expenseCategories, kindName, methodName, paymentKinds, paymentMethods } from "@/content/business";
import { askDeleteExpense, askDeletePayment } from "@/lib/actions";
import { addMonths, fmtDay, fmtMonthLong, fyOf, inr, monthKey } from "@/lib/format";
import { useData } from "@/lib/store";
import { useToday } from "@/lib/hooks";
import { ui } from "@/lib/ui";
import { Empty, LoadingPage, PageHeader } from "@/components/ui/bits";
import { Icon } from "@/components/ui/Icon";

const PERIODS = [
  { id: "month", name: "This month" },
  { id: "last", name: "Last month" },
  { id: "fy", name: "This FY" },
  { id: "all", name: "All time" },
] as const;
type Period = (typeof PERIODS)[number]["id"];

type Row = { id: string; date: string; amount: number; who: string; clientId: string; tag: string; method?: string; note: string; kind: "in" | "out" };

export function Ledger() {
  const data = useData();
  const today = useToday();
  const [tab, setTab] = useState<"in" | "out">("in");
  const [period, setPeriod] = useState<Period>("fy");
  const [kind, setKind] = useState("all");
  const [method, setMethod] = useState("all");
  const [q, setQ] = useState("");
  const query = useDeferredValue(q.trim().toLowerCase());

  const range = useMemo(() => {
    if (!today) return ["", ""];
    const m = monthKey(today);
    if (period === "month") return [`${m}-01`, `${m}-31`];
    if (period === "last") { const l = addMonths(m, -1); return [`${l}-01`, `${l}-31`]; }
    if (period === "fy") { const f = fyOf(today); return [f.start, f.end]; }
    return ["0000-01-01", "9999-12-31"];
  }, [period, today]);

  const { rows, income, expenses } = useMemo(() => {
    if (!data) return { rows: [] as Row[], income: 0, expenses: 0 };
    const name = new Map(data.clients.map((c) => [c.id, c.name]));
    const inR = (d: string) => d >= range[0] && d <= range[1];
    const pay = data.payments.filter((p) => inR(p.date));
    const exp = data.expenses.filter((e) => inR(e.date));
    const income = pay.reduce((a, p) => a + p.amount, 0);
    const expenses = exp.reduce((a, e) => a + e.amount, 0);
    const all: Row[] = tab === "in"
      ? pay.filter((p) => (kind === "all" || p.kind === kind) && (method === "all" || p.method === method)).map((p) => ({
          id: p.id, date: p.date, amount: p.amount, who: name.get(p.clientId) ?? "Deleted client", clientId: p.clientId, tag: kindName(p.kind), method: methodName(p.method), note: p.note, kind: "in",
        }))
      : exp.filter((e) => kind === "all" || e.category === kind).map((e) => ({
          id: e.id, date: e.date, amount: e.amount, who: name.get(e.clientId) ?? "General", clientId: e.clientId, tag: categoryName(e.category), note: e.note, kind: "out",
        }));
    const rows = all
      .filter((r) => !query || [r.who, r.note, r.tag].some((s) => s.toLowerCase().includes(query)) || String(r.amount).includes(query))
      .sort((a, b) => b.date.localeCompare(a.date));
    return { rows, income, expenses };
  }, [data, range, tab, kind, method, query]);

  if (!data || !today) return <LoadingPage />;
  const shownTotal = rows.reduce((a, r) => a + r.amount, 0);
  const groups: { key: string; rows: Row[] }[] = [];
  for (const r of rows) {
    const k = monthKey(r.date);
    if (groups[groups.length - 1]?.key !== k) groups.push({ key: k, rows: [] });
    groups[groups.length - 1].rows.push(r);
  }
  const options = tab === "in" ? paymentKinds : expenseCategories;

  return (
    <div>
      <PageHeader title="Payments" sub="Money in, money out, and what's left.">
        <button type="button" className="btn btn-light" onClick={() => ui.openExpense()}>
          <Icon name="minus" size={18} />
          Expense
        </button>
        <button type="button" className="btn btn-dark" onClick={() => ui.openPayment()}>
          <Icon name="plus" size={18} />
          Record payment
        </button>
      </PageHeader>

      <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:px-0" role="group" aria-label="Period">
        {PERIODS.map((p) => (
          <button key={p.id} type="button" className="chip" aria-pressed={period === p.id} onClick={() => setPeriod(p.id)}>{p.name}</button>
        ))}
      </div>

      <section className="mb-4 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-ink-200 bg-ink-200" aria-label="Totals for this period">
        {[
          ["Income", income],
          ["Expenses", expenses],
          ["Profit", income - expenses],
        ].map(([k, v]) => (
          <div key={k} className="bg-white px-4 py-4 lg:px-6">
            <p className="text-sm font-medium text-ink-600">{k}</p>
            <p className="tnum mt-1 text-[19px] font-semibold tracking-tight sm:text-[24px]">{inr(v as number)}</p>
          </div>
        ))}
      </section>

      <div className="card overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-ink-100 p-3 lg:flex-row lg:items-center lg:p-4">
          <div role="group" aria-label="Show" className="flex rounded-xl bg-ink-100 p-1">
            {([["in", "Income"], ["out", "Expenses"]] as const).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={tab === id}
                className={`min-h-10 flex-1 rounded-lg px-4 text-[15px] font-medium transition-colors duration-150 lg:flex-none ${tab === id ? "bg-white text-ink-950 shadow-[0_1px_2px_rgba(19,19,22,.08)]" : "text-ink-600 hover:text-ink-950"}`}
                onClick={() => { setTab(id); setKind("all"); setMethod("all"); }}
              >
                {label}
              </button>
            ))}
          </div>
          <label className="relative block lg:ml-auto lg:w-64">
            <span className="sr-only">Search {tab === "in" ? "payments" : "expenses"}</span>
            <Icon name="search" size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input type="search" data-search className="input min-h-10 py-1.5 pl-10 text-[15px]" placeholder="Search client, note, amount" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          <div className="grid grid-cols-2 gap-2 lg:flex">
            <select aria-label={tab === "in" ? "Kind" : "Category"} className="input min-h-10 py-1.5 text-[15px] lg:w-40" value={kind} onChange={(e) => setKind(e.target.value)}>
              <option value="all">{tab === "in" ? "All kinds" : "All categories"}</option>
              {options.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
            </select>
            {tab === "in" && (
              <select aria-label="Method" className="input min-h-10 py-1.5 text-[15px] lg:w-36" value={method} onChange={(e) => setMethod(e.target.value)}>
                <option value="all">All methods</option>
                {paymentMethods.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
              </select>
            )}
          </div>
        </div>

        {rows.length === 0 ? (
          <Empty
            icon={tab === "in" ? "wallet" : "receipt"}
            title={tab === "in" ? "No payments here" : "No expenses here"}
            body={query || kind !== "all" || method !== "all" ? "Try another search, filter or period." : tab === "in" ? "Record advances, finals and monthly fees as they come in." : "Domains, hosting and tools: add them so profit is real."}
          >
            <button type="button" className="btn btn-dark" onClick={() => (tab === "in" ? ui.openPayment() : ui.openExpense())}>
              {tab === "in" ? "Record payment" : "Add expense"}
            </button>
          </Empty>
        ) : (
          <div>
            {groups.map((g) => (
              <section key={g.key} aria-label={fmtMonthLong(g.key)}>
                <h3 className="tnum flex justify-between bg-ink-50 px-4 py-2 text-sm font-medium text-ink-600 lg:px-5">
                  <span>{fmtMonthLong(g.key)}</span>
                  <span>{inr(g.rows.reduce((a, r) => a + r.amount, 0))}</span>
                </h3>
                <ul className="divide-y divide-ink-100">
                  {g.rows.map((r) => (
                    <li key={r.id} className="flex items-center gap-3 px-4 py-3 lg:px-5">
                      <span className="tnum hidden w-16 shrink-0 text-[15px] text-ink-600 sm:block">{fmtDay(r.date)}</span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[15px] font-medium">
                          {r.kind === "in" && r.clientId ? (
                            <Link href={`/client/?id=${encodeURIComponent(r.clientId)}`} className="hover:underline">{r.who}</Link>
                          ) : r.who}
                        </p>
                        <p className="truncate text-sm text-ink-500">
                          <span className="sm:hidden">{fmtDay(r.date)} · </span>
                          {r.tag}{r.method ? ` · ${r.method}` : ""}{r.note ? ` · ${r.note}` : ""}
                        </p>
                      </div>
                      <p className="tnum shrink-0 text-[15px] font-semibold">{r.kind === "out" ? "−" : ""}{inr(r.amount)}</p>
                      <div className="-mr-2 flex shrink-0">
                        {r.kind === "in" && (
                          <Link href={`/receipt/?id=${encodeURIComponent(r.id)}`} className="btn btn-quiet btn-sm btn-icon" aria-label={`Receipt for ${inr(r.amount)} from ${r.who}`}>
                            <Icon name="receipt" size={18} />
                          </Link>
                        )}
                        <button type="button" className="btn btn-quiet btn-sm btn-icon" aria-label={`Edit ${inr(r.amount)} ${r.kind === "in" ? "payment" : "expense"}`} onClick={() => (r.kind === "in" ? ui.openPayment({ id: r.id }) : ui.openExpense(r.id))}>
                          <Icon name="edit" size={18} />
                        </button>
                        <button type="button" className="btn btn-quiet btn-sm btn-icon hidden text-ink-500 hover:text-danger sm:inline-flex" aria-label={`Delete ${inr(r.amount)} ${r.kind === "in" ? "payment" : "expense"}`} onClick={() => (r.kind === "in" ? askDeletePayment(r.id) : askDeleteExpense(r.id))}>
                          <Icon name="trash" size={18} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            <p className="tnum flex justify-between border-t border-ink-200 px-4 py-3 text-[15px] font-semibold lg:px-5">
              <span>{rows.length} {tab === "in" ? "payment" : "expense"}{rows.length === 1 ? "" : "s"} shown</span>
              <span>{inr(shownTotal)}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
