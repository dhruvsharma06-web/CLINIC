"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { kindName, methodName, packageName } from "@/content/business";
import { isProjectPayment, projectValue, receiptNo } from "@/lib/derive";
import { fmtDate, fmtMonthLong, inWords, inr, monthKey } from "@/lib/format";
import { useData } from "@/lib/store";
import { Empty, LoadingPage } from "@/components/ui/bits";
import { Icon } from "@/components/ui/Icon";

/** Printable payment receipt (not a tax invoice). Print CSS strips the app chrome. */
export function Receipt() {
  const id = useSearchParams().get("id") ?? "";
  const data = useData();
  if (!data) return <LoadingPage />;
  const p = data.payments.find((x) => x.id === id);
  const c = p && data.clients.find((x) => x.id === p.clientId);
  if (!p || !c) {
    return (
      <div className="card">
        <Empty icon="receipt" title="Receipt not found" body="The payment may have been deleted.">
          <Link href="/payments/" className="btn btn-dark">All payments</Link>
        </Empty>
      </div>
    );
  }
  const prof = data.profile;
  const no = receiptNo(p, data.payments);
  const value = projectValue(c);
  // Paid up to and including this payment (by date, then entry order).
  const upTo = data.payments.filter(
    (x) => x.clientId === c.id && isProjectPayment(x) && (x.date < p.date || (x.date === p.date && x.createdAt <= p.createdAt)),
  );
  const paidToDate = upTo.reduce((a, x) => a + x.amount, 0);
  const forLine =
    p.kind === "maintenance"
      ? `Website maintenance, ${fmtMonthLong(monthKey(p.date))}`
      : p.kind === "addon"
        ? `Website add-on${c.addOns.length ? `: ${c.addOns.map((a) => a.name).join(", ")}` : ""}`
        : `Website, ${packageName(c.packageId)} package (${kindName(p.kind).toLowerCase()} payment)`;

  return (
    <div>
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link href={`/client/?id=${encodeURIComponent(c.id)}`} className="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-lg px-2 text-[15px] font-medium text-ink-600 hover:text-ink-950">
          <Icon name="chevronLeft" size={18} />
          {c.name}
        </Link>
        <button type="button" className="btn btn-dark" onClick={() => window.print()}>
          <Icon name="printer" size={18} />
          Print or save PDF
        </button>
      </div>

      <article className="card print-plain mx-auto max-w-[720px] p-6 sm:p-10" aria-label={`Receipt ${no}`}>
        <header className="flex flex-col gap-6 border-b border-ink-200 pb-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[20px] font-semibold tracking-tight">{prof.brand}</p>
            <p className="mt-0.5 text-[15px] text-ink-600">{prof.name}{prof.phone && ` · ${prof.phone}`}</p>
            {prof.upi && <p className="text-[15px] text-ink-600">UPI: {prof.upi}</p>}
          </div>
          <div className="sm:text-right">
            <h1 className="text-[22px] font-semibold">Payment receipt</h1>
            <p className="tnum mt-0.5 text-[15px] text-ink-600">{no}</p>
            <p className="tnum text-[15px] text-ink-600">{fmtDate(p.date)}</p>
          </div>
        </header>

        <section className="grid gap-6 py-6 sm:grid-cols-2">
          <div>
            <h2 className="text-sm font-medium text-ink-500">Received from</h2>
            <p className="mt-1 text-[17px] font-semibold">{c.name}</p>
            {(c.contact || c.area) && <p className="text-[15px] text-ink-600">{[c.contact, c.area].filter(Boolean).join(", ")}</p>}
          </div>
          <div className="sm:text-right">
            <h2 className="text-sm font-medium text-ink-500">Amount received</h2>
            <p className="tnum mt-1 text-[34px] font-semibold leading-none tracking-tight">{inr(p.amount)}</p>
            <p className="mt-2 text-[15px] text-ink-600">Rupees {inWords(p.amount).toLowerCase()} only</p>
          </div>
        </section>

        <dl className="divide-y divide-ink-100 rounded-xl border border-ink-200 text-[15px]">
          {[
            ["For", forLine],
            ["Paid by", methodName(p.method)],
            ...(p.note ? [["Note", p.note]] : []),
            ...(isProjectPayment(p)
              ? [
                  ["Project value", inr(value)],
                  ["Paid to date", inr(paidToDate)],
                  ["Balance", inr(Math.max(0, value - paidToDate))],
                ]
              : []),
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6 px-4 py-2.5">
              <dt className="shrink-0 text-ink-600">{k}</dt>
              <dd className="tnum text-right font-medium">{v}</dd>
            </div>
          ))}
        </dl>

        <footer className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-[40ch] text-sm text-ink-500">Thank you for your business. This is a payment receipt, not a tax invoice.</p>
          <div className="text-center">
            <div className="h-10 w-48 border-b border-ink-400" aria-hidden />
            <p className="mt-1.5 text-sm text-ink-600">{prof.name}</p>
          </div>
        </footer>
      </article>
    </div>
  );
}
