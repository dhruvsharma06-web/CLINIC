"use client";

/** Destructive actions: always confirm first, always offer Undo after. */
import { db } from "./store";
import { inr } from "./format";
import { ui } from "./ui";

export function askDeleteClient(id: string, after?: () => void) {
  const d = db.get();
  const c = d.clients.find((x) => x.id === id);
  if (!c) return;
  const n = d.payments.filter((p) => p.clientId === id).length;
  ui.confirm({
    title: `Delete ${c.name}?`,
    body: n ? `This also removes their ${n} payment${n === 1 ? "" : "s"}. You can undo right after.` : "You can undo right after.",
    action: "Delete client",
    onConfirm: () => {
      ui.closeSheet();
      const removed = db.removeClient(id);
      after?.();
      ui.toast(`Deleted ${c.name}`, () => db.restore(removed));
    },
  });
}

export function askDeletePayment(id: string) {
  const d = db.get();
  const p = d.payments.find((x) => x.id === id);
  if (!p) return;
  const who = d.clients.find((c) => c.id === p.clientId)?.name ?? "client";
  ui.confirm({
    title: `Delete ${inr(p.amount)} payment?`,
    body: `From ${who}. Their balance goes back up. You can undo right after.`,
    action: "Delete payment",
    onConfirm: () => {
      ui.closeSheet();
      const removed = db.removePayment(id);
      ui.toast("Payment deleted", () => db.restore(removed));
    },
  });
}

export function askDeleteExpense(id: string) {
  const e = db.get().expenses.find((x) => x.id === id);
  if (!e) return;
  ui.confirm({
    title: `Delete ${inr(e.amount)} expense?`,
    body: "You can undo right after.",
    action: "Delete expense",
    onConfirm: () => {
      ui.closeSheet();
      const removed = db.removeExpense(id);
      ui.toast("Expense deleted", () => db.restore(removed));
    },
  });
}
