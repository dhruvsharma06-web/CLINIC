"use client";

import { ui, useUI } from "@/lib/ui";
import { askDeleteClient, askDeleteExpense, askDeletePayment } from "@/lib/actions";
import { Sheet } from "@/components/ui/Modal";
import { Icon } from "@/components/ui/Icon";
import { ClientForm } from "./ClientForm";
import { PaymentForm } from "./PaymentForm";
import { ExpenseForm } from "./ExpenseForm";

function Footer({ formId, label, onDelete }: { formId: string; label: string; onDelete?: () => void }) {
  return (
    <>
      {onDelete && (
        <button type="button" className="btn btn-quiet mr-auto -ml-2 text-danger hover:text-danger" onClick={onDelete}>
          <Icon name="trash" size={18} />
          Delete
        </button>
      )}
      <button type="button" className="btn btn-light" onClick={ui.closeSheet}>
        Cancel
      </button>
      <button type="submit" form={formId} className="btn btn-dark">
        {label}
      </button>
    </>
  );
}

/** The add/edit sheets, mounted once. Each opens fresh (keyed by record id). */
export function SheetHost() {
  const { sheet } = useUI();
  const c = sheet?.kind === "client" ? sheet : null;
  const p = sheet?.kind === "payment" ? sheet : null;
  const e = sheet?.kind === "expense" ? sheet : null;
  return (
    <>
      <Sheet
        open={!!c}
        onClose={ui.closeSheet}
        title={c?.id ? "Edit client" : "New client"}
        subtitle={c?.id ? undefined : "Only the business name is required."}
        footer={<Footer formId="client-form" label={c?.id ? "Save changes" : "Add client"} onDelete={c?.id ? () => askDeleteClient(c.id!) : undefined} />}
      >
        {c && <ClientForm key={c.id ?? "new"} id={c.id} formId="client-form" />}
      </Sheet>
      <Sheet
        open={!!p}
        onClose={ui.closeSheet}
        title={p?.id ? "Edit payment" : "Record payment"}
        footer={<Footer formId="payment-form" label={p?.id ? "Save changes" : "Record payment"} onDelete={p?.id ? () => askDeletePayment(p.id!) : undefined} />}
      >
        {p && <PaymentForm key={p.id ?? `new-${p.clientId ?? ""}`} id={p.id} clientId={p.clientId} formId="payment-form" />}
      </Sheet>
      <Sheet
        open={!!e}
        onClose={ui.closeSheet}
        title={e?.id ? "Edit expense" : "Add expense"}
        subtitle={e?.id ? undefined : "Domains, hosting, tools: so profit is real."}
        footer={<Footer formId="expense-form" label={e?.id ? "Save changes" : "Add expense"} onDelete={e?.id ? () => askDeleteExpense(e.id!) : undefined} />}
      >
        {e && <ExpenseForm key={e.id ?? "new"} id={e.id} formId="expense-form" />}
      </Sheet>
    </>
  );
}
