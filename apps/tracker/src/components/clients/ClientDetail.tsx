"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { kindName, methodName, packageName, planName, stages, steps, typeName, type Stage } from "@/content/business";
import { askDeleteClient } from "@/lib/actions";
import { moneyFor } from "@/lib/derive";
import { daysBetween, fmtDate, fmtDay, inr, relDays } from "@/lib/format";
import { callHref, canMessage, duesMessage, extAttrs, waHref } from "@/lib/links";
import { db, useData } from "@/lib/store";
import { useToday } from "@/lib/hooks";
import { ui } from "@/lib/ui";
import { CardHead, Empty, LoadingPage, StageDot, Tag } from "@/components/ui/bits";
import { Icon } from "@/components/ui/Icon";

export function ClientDetail() {
  const params = useSearchParams();
  const id = params.get("id") ?? "";
  const data = useData();
  const today = useToday();
  const router = useRouter();
  const client = data?.clients.find((c) => c.id === id);
  const payments = useMemo(
    () => (data ? data.payments.filter((p) => p.clientId === id).sort((a, b) => b.date.localeCompare(a.date)) : []),
    [data, id],
  );

  if (!data || !today) return <LoadingPage />;
  if (!client) {
    return (
      <div className="card">
        <Empty icon="users" title="Client not found" body="It may have been deleted, or the link is from another device.">
          <Link href="/clients/" className="btn btn-dark">All clients</Link>
        </Empty>
      </div>
    );
  }

  const m = moneyFor(client, data.payments);
  const pct = m.value ? Math.min(100, Math.round((m.paid / m.value) * 100)) : 0;
  const dateOf: Record<string, string> = { call: client.startDate, preview: client.previewDate, build: "", launch: client.launchDate, maintain: "" };
  const renewal = (d: string) => {
    if (!d) return <span className="text-ink-400">Not set</span>;
    const n = daysBetween(today, d);
    return (
      <span className="flex flex-wrap items-center justify-end gap-2">
        <span className="tnum">{fmtDate(d)}</span>
        {n < 0 ? <Tag tone="danger">overdue</Tag> : n <= 30 ? <Tag tone="warn">{relDays(n)}</Tag> : null}
      </span>
    );
  };

  return (
    <div>
      <Link href="/clients/" className="-ml-2 mb-3 inline-flex min-h-11 items-center gap-1 rounded-lg px-2 text-[15px] font-medium text-ink-600 hover:text-ink-950">
        <Icon name="chevronLeft" size={18} />
        Clients
      </Link>

      <header className="mb-6 flex flex-col gap-4 lg:mb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-[28px] font-semibold leading-tight lg:text-[32px]">{client.name}</h1>
            {client.sample && <Tag tone="warn">Sample</Tag>}
          </div>
          <p className="mt-1 text-[15px] text-ink-600">
            {typeName(client.type)}
            {client.area && ` · ${client.area}`}
            {client.contact && ` · ${client.contact}`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="relative">
            <span className="sr-only">Stage</span>
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"><StageDot stage={client.status} /></span>
            <select
              className="input w-auto pl-8 font-medium"
              value={client.status}
              onChange={(e) => {
                db.setStatus(client.id, e.target.value as Stage);
                ui.toast(`Moved to ${stages.find((s) => s.id === e.target.value)?.name}`);
              }}
            >
              {stages.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </label>
          {canMessage(client) && (
            <a href={waHref(client, `Hi ${client.contact || "there"}, `)} target="_blank" rel="noopener noreferrer" className="btn btn-light btn-icon" aria-label={`WhatsApp ${client.name}`}>
              <Icon name="whatsapp" />
            </a>
          )}
          {client.phone && (
            <a href={callHref(client)} className="btn btn-light btn-icon" aria-label={`Call ${client.name}`}>
              <Icon name="phone" />
            </a>
          )}
          <button type="button" className="btn btn-light" onClick={() => ui.openClient(client.id)}>
            <Icon name="edit" size={18} />
            Edit
          </button>
          <button type="button" className="btn btn-quiet btn-icon text-ink-500 hover:text-danger" aria-label={`Delete ${client.name}`} onClick={() => askDeleteClient(client.id, () => router.push("/clients/"))}>
            <Icon name="trash" />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <section className="card rise p-5 lg:p-6">
            <h2 className="sr-only">Money</h2>
            <dl className="grid grid-cols-3 gap-3">
              <div>
                <dt className="text-sm font-medium text-ink-600">Project value</dt>
                <dd className="tnum mt-1 text-[22px] font-semibold tracking-tight sm:text-[26px]">{inr(m.value)}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-ink-600">Paid</dt>
                <dd className="tnum mt-1 text-[22px] font-semibold tracking-tight sm:text-[26px]">{inr(m.paid)}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-ink-600">Outstanding</dt>
                <dd className={`tnum mt-1 text-[22px] font-semibold tracking-tight sm:text-[26px] ${m.due ? "" : "text-ink-400"}`}>{inr(m.due)}</dd>
              </div>
            </dl>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-ink-100" role="img" aria-label={`${pct}% of project value paid`}>
              <div className="bar-grow-x h-full rounded-full bg-mint-500" style={{ width: `${pct}%` }} />
            </div>
            <p className="mt-2 text-sm text-ink-500">
              {pct}% paid
              {!m.owes && m.balance > 0 && client.status !== "lost" && " · balance becomes due once the build starts"}
              {client.status === "lost" && m.balance > 0 && " · marked Lost, not counted as due"}
              {m.balance < 0 && ` · ${inr(-m.balance)} paid above the agreed value`}
              {m.maintenancePaid > 0 && ` · ${inr(m.maintenancePaid)} maintenance received`}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" className="btn btn-dark" onClick={() => ui.openPayment({ clientId: client.id })}>
                <Icon name="rupee" size={18} />
                Record payment
              </button>
              {m.due > 0 && canMessage(client) && (
                <a href={waHref(client, duesMessage(client, m.due, data.profile))} target="_blank" rel="noopener noreferrer" className="btn btn-mint">
                  <Icon name="whatsapp" size={18} />
                  Remind about {inr(m.due)}
                </a>
              )}
            </div>
          </section>

          <section className="card rise p-5 lg:p-6" style={{ ["--i" as string]: 1 }}>
            <CardHead title="Payments" sub={payments.length ? `${payments.length} recorded` : undefined} />
            {payments.length === 0 ? (
              <Empty icon="wallet" title="No payments yet" body="Record the advance when the free preview is approved." />
            ) : (
              <ul className="mt-3 divide-y divide-ink-100">
                {payments.map((p) => (
                  <li key={p.id} className="flex items-center gap-3 py-2.5">
                    <div className="min-w-0 flex-1">
                      <p className="text-[15px] font-medium">{kindName(p.kind)} <span className="font-normal text-ink-500">· {methodName(p.method)}</span></p>
                      <p className="truncate text-sm text-ink-500">{fmtDate(p.date)}{p.note && ` · ${p.note}`}</p>
                    </div>
                    <p className="tnum text-[15px] font-semibold">{inr(p.amount)}</p>
                    <div className="-mr-2 flex">
                      <Link href={`/receipt/?id=${encodeURIComponent(p.id)}`} className="btn btn-quiet btn-sm btn-icon" aria-label={`Receipt for ${inr(p.amount)} on ${fmtDay(p.date)}`}>
                        <Icon name="receipt" size={18} />
                      </Link>
                      <button type="button" className="btn btn-quiet btn-sm btn-icon" aria-label={`Edit ${inr(p.amount)} payment`} onClick={() => ui.openPayment({ id: p.id })}>
                        <Icon name="edit" size={18} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {client.notes && (
            <section className="card rise p-5 lg:p-6" style={{ ["--i" as string]: 2 }}>
              <CardHead title="Notes" />
              <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-ink-800">{client.notes}</p>
            </section>
          )}
        </div>

        <div className="space-y-4">
          <section className="card rise p-5 lg:p-6" style={{ ["--i" as string]: 1 }}>
            <CardHead title="Progress" />
            {client.status === "lost" ? (
              <p className="mt-3 text-[15px] text-ink-600">Marked as lost. Move it back to Lead any time.</p>
            ) : (
              <ol className="mt-4">
                {steps.map((s, i) => {
                  const done = (s.reached as readonly string[]).includes(client.status);
                  const date = dateOf[s.id];
                  return (
                    <li key={s.id} className="relative flex gap-3 pb-4 last:pb-0">
                      {i < steps.length - 1 && <span aria-hidden className={`absolute left-[11px] top-6 h-[calc(100%-16px)] w-0.5 rounded-full ${done ? "bg-mint-500" : "bg-ink-200"}`} />}
                      <span className={`grid size-6 shrink-0 place-items-center rounded-full ${done ? "bg-mint-600 text-white" : "bg-white text-ink-400 ring-2 ring-inset ring-ink-200"}`}>
                        {done ? <Icon name="check" size={14} /> : <span className="tnum text-xs font-semibold">{i + 1}</span>}
                      </span>
                      <div className="-mt-0.5 flex min-w-0 flex-1 items-baseline justify-between gap-2">
                        <span className={`text-[15px] ${done ? "font-medium" : "text-ink-600"}`}>
                          {s.name}
                          <span className="sr-only">{done ? " (done)" : " (not yet)"}</span>
                        </span>
                        {date && <span className="tnum shrink-0 text-sm text-ink-500">{fmtDay(date)}</span>}
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </section>

          <section className="card rise p-5 lg:p-6" style={{ ["--i" as string]: 2 }}>
            <CardHead title="Details" />
            <dl className="mt-3 divide-y divide-ink-100 text-[15px]">
              <Row k="Package">{packageName(client.packageId)} · <span className="tnum">{inr(client.price)}</span></Row>
              {client.addOns.map((a) => (
                <Row key={a.id} k={a.name}><span className="tnum">+ {inr(a.price)}</span></Row>
              ))}
              <Row k="Phone">{client.phone || <span className="text-ink-400">Not set</span>}</Row>
              <Row k="Live site">
                {client.liveUrl ? (
                  <a href={client.liveUrl} {...extAttrs(client.liveUrl)} className="inline-flex max-w-full items-center gap-1 truncate font-medium text-ink-950 underline decoration-ink-300 underline-offset-2 hover:decoration-ink-950">
                    <span className="truncate">{client.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                    <Icon name="external" size={15} />
                  </a>
                ) : <span className="text-ink-400">Not live yet</span>}
              </Row>
              <Row k="Domain">{client.domain || <span className="text-ink-400">Not set</span>}</Row>
              <Row k="Domain renews">{renewal(client.domainRenewal)}</Row>
              <Row k="Hosting renews">{renewal(client.hostingRenewal)}</Row>
              <Row k="Maintenance">
                {client.plan === "none" ? <span className="text-ink-400">No plan</span> : <>{planName(client.plan)} · <span className="tnum">{inr(client.monthlyFee)}/mo</span></>}
              </Row>
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
}

function Row({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5">
      <dt className="shrink-0 text-ink-600">{k}</dt>
      <dd className="min-w-0 text-right">{children}</dd>
    </div>
  );
}
