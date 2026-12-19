"use client";

import { useRef, useState } from "react";
import { expenseCategories, type ExpenseCategory } from "@/content/business";
import { db, newId } from "@/lib/store";
import { inr, isDate, todayIST } from "@/lib/format";
import { ui } from "@/lib/ui";
import { Field, describedBy } from "@/components/ui/bits";
import { Segmented } from "@/components/ui/Segmented";
import { toAmount } from "./ClientForm";

type Form = { amount: string; date: string; category: ExpenseCategory; clientId: string; note: string };
type Errors = Partial<Record<"amount" | "date", string>>;

function validate(f: Form): Errors {
  const e: Errors = {};
  const a = toAmount(f.amount);
  if (!a || Number.isNaN(a)) e.amount = "Enter an amount above ₹0.";
  if (!isDate(f.date)) e.date = "Pick a date.";
  return e;
}

export function ExpenseForm({ id, formId }: { id?: string; formId: string }) {
  const d = db.get();
  const [f, setF] = useState<Form>(() => {
    const x = id ? d.expenses.find((e) => e.id === id) : undefined;
    return x
      ? { amount: String(x.amount), date: x.date, category: x.category, clientId: x.clientId, note: x.note }
      : { amount: "", date: todayIST(), category: "domain", clientId: "", note: "" };
  });
  const [errors, setErrors] = useState<Errors>({});
  const tried = useRef(false);
  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    const next = { ...f, [k]: v };
    setF(next);
    if (tried.current) setErrors(validate(next));
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    tried.current = true;
    const e = validate(f);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(`ef-${first}`)?.focus();
      return;
    }
    const amount = toAmount(f.amount) || 0;
    const existing = id ? d.expenses.find((x) => x.id === id) : undefined;
    db.saveExpense({ id: id ?? newId(), amount, date: f.date, category: f.category, clientId: f.clientId, note: f.note.trim(), ...(existing?.sample ? { sample: true } : {}) });
    ui.closeSheet();
    ui.toast(id ? "Expense updated" : `Expense of ${inr(amount)} added`);
  };

  return (
    <form id={formId} onSubmit={submit} noValidate className="space-y-5 pt-1">
      <div className="grid grid-cols-2 gap-4">
        <Field id="ef-amount" label="Amount (₹)" error={errors.amount}>
          <input id="ef-amount" aria-invalid={errors.amount ? true : undefined} aria-describedby={describedBy("ef-amount", errors.amount)} inputMode="numeric" className="input tnum text-lg font-semibold" value={f.amount} onChange={(e) => set("amount", e.target.value)} placeholder="0" data-autofocus />
        </Field>
        <Field id="ef-date" label="Date" error={errors.date}>
          <input id="ef-date" aria-invalid={errors.date ? true : undefined} aria-describedby={describedBy("ef-date", errors.date)} type="date" className="input" value={f.date} onChange={(e) => set("date", e.target.value)} />
        </Field>
      </div>
      <div>
        <p className="field-label">Category</p>
        <Segmented label="Expense category" value={f.category} options={expenseCategories} onChange={(v) => set("category", v)} />
      </div>
      <Field id="ef-client" label="For client" optional>
        <select id="ef-client" className="input" value={f.clientId} onChange={(e) => set("clientId", e.target.value)}>
          <option value="">General (no client)</option>
          {[...d.clients].sort((a, b) => a.name.localeCompare(b.name)).map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </Field>
      <Field id="ef-note" label="Note" optional>
        <input id="ef-note" className="input" value={f.note} onChange={(e) => set("note", e.target.value)} placeholder="e.g. Domain renewal, business.in" />
      </Field>
    </form>
  );
}
