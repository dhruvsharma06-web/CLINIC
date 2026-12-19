"use client";

import { useMemo, useRef, useState } from "react";
import { paymentKinds, paymentMethods, type PaymentKind, type PaymentMethod } from "@/content/business";
import { db, newId } from "@/lib/store";
import { moneyFor } from "@/lib/derive";
import { inr, isDate, todayIST } from "@/lib/format";
import { ui } from "@/lib/ui";
import { Field, describedBy } from "@/components/ui/bits";
import { Segmented } from "@/components/ui/Segmented";
import { toAmount } from "./ClientForm";

type Form = { clientId: string; amount: string; date: string; kind: PaymentKind; method: PaymentMethod; note: string };
type Errors = Partial<Record<"clientId" | "amount" | "date", string>>;

function validate(f: Form): Errors {
  const e: Errors = {};
  if (!f.clientId) e.clientId = "Pick who paid.";
  const a = toAmount(f.amount);
  if (!a || Number.isNaN(a)) e.amount = "Enter an amount above ₹0.";
  if (!isDate(f.date)) e.date = "Pick the date it was paid.";
  return e;
}

export function PaymentForm({ id, clientId, formId }: { id?: string; clientId?: string; formId: string }) {
  const d = db.get();
  const clients = useMemo(
    () => [...d.clients].sort((a, b) => Number(a.status === "lost") - Number(b.status === "lost") || a.name.localeCompare(b.name)),
    [d.clients],
  );
  const [f, setF] = useState<Form>(() => {
    const p = id ? d.payments.find((x) => x.id === id) : undefined;
    if (p) return { clientId: p.clientId, amount: String(p.amount), date: p.date, kind: p.kind, method: p.method, note: p.note };
    const c = d.clients.find((x) => x.id === clientId);
    let kind: PaymentKind = "advance";
    if (c) {
      const m = moneyFor(c, d.payments);
      kind = m.paid === 0 ? "advance" : m.balance > 0 ? "final" : c.plan !== "none" ? "maintenance" : "addon";
    }
    return { clientId: clientId ?? "", amount: "", date: todayIST(), kind, method: "upi", note: "" };
  });
  const [errors, setErrors] = useState<Errors>({});
  const tried = useRef(false);
  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    const next = { ...f, [k]: v };
    setF(next);
    if (tried.current) setErrors(validate(next));
  };

  const client = d.clients.find((c) => c.id === f.clientId);
  // Balance shown without this payment counted, so editing a payment shows the right "fill" amount.
  const money = client ? moneyFor(client, d.payments.filter((p) => p.id !== id)) : null;

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    tried.current = true;
    const e = validate(f);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(`pf-${first}`)?.focus();
      return;
    }
    const amount = toAmount(f.amount) || 0;
    const existing = id ? d.payments.find((p) => p.id === id) : undefined;
    db.savePayment({
      id: id ?? newId(),
      clientId: f.clientId,
      amount,
      date: f.date,
      kind: f.kind,
      method: f.method,
      note: f.note.trim(),
      ...(existing?.sample ? { sample: true } : {}),
    });
    ui.closeSheet();
    ui.toast(id ? "Payment updated" : `${inr(amount)} from ${client?.name ?? "client"} recorded`);
  };

  const err = (k: keyof Errors) => ({
    id: `pf-${k}`,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": describedBy(`pf-${k}`, errors[k]),
  });

  return (
    <form id={formId} onSubmit={submit} noValidate className="space-y-5 pt-1">
      {clients.length === 0 ? (
        <p className="rounded-xl bg-warn-bg px-4 py-3 text-[15px] text-warn">Add a client first, then record their payments.</p>
      ) : (
        <Field id="pf-clientId" label="Client" error={errors.clientId}>
          <select {...err("clientId")} className="input" value={f.clientId} onChange={(e) => set("clientId", e.target.value)} data-autofocus={!clientId || undefined}>
            <option value="">Choose a client…</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>{c.name}{c.status === "lost" ? " (lost)" : ""}</option>
            ))}
          </select>
        </Field>
      )}

      {client && money && (
        <div className="grid grid-cols-3 gap-px overflow-hidden rounded-xl bg-ink-200 text-center">
          {[
            ["Project", money.value],
            ["Paid", money.paid],
            ["Balance", Math.max(0, money.balance)],
          ].map(([k, v]) => (
            <div key={k} className="bg-ink-50 px-2 py-2.5">
              <p className="text-[13px] text-ink-600">{k}</p>
              <p className="tnum text-[15px] font-semibold">{inr(v as number)}</p>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <Field id="pf-amount" label="Amount (₹)" error={errors.amount}>
          <input {...err("amount")} inputMode="numeric" className="input tnum text-lg font-semibold" value={f.amount} onChange={(e) => set("amount", e.target.value)} placeholder="0" data-autofocus={clientId ? true : undefined} />
        </Field>
        <Field id="pf-date" label="Date" error={errors.date}>
          <input {...err("date")} type="date" className="input" value={f.date} onChange={(e) => set("date", e.target.value)} />
        </Field>
      </div>
      {client && money && (
        <div className="-mt-2 flex flex-wrap gap-2">
          {money.balance > 0 && (
            <button type="button" className="chip" onClick={() => set("amount", String(money.balance))}>
              Fill balance {inr(money.balance)}
            </button>
          )}
          {client.monthlyFee > 0 && (
            <button type="button" className="chip" onClick={() => setF({ ...f, amount: String(client.monthlyFee), kind: "maintenance" })}>
              Monthly fee {inr(client.monthlyFee)}
            </button>
          )}
        </div>
      )}

      <div>
        <p className="field-label">For</p>
        <Segmented label="Payment kind" value={f.kind} options={paymentKinds} onChange={(v) => set("kind", v)} />
        <p className="mt-1.5 text-sm text-ink-500">
          {f.kind === "maintenance" ? "Counts as recurring income, not toward the project balance." : "Counts toward the project balance."}
        </p>
      </div>
      <div>
        <p className="field-label">Paid by</p>
        <Segmented label="Payment method" value={f.method} options={paymentMethods} onChange={(v) => set("method", v)} />
      </div>
      <Field id="pf-note" label="Note" optional>
        <input id="pf-note" className="input" value={f.note} onChange={(e) => set("note", e.target.value)} placeholder="e.g. Advance at preview" />
      </Field>
    </form>
  );
}
