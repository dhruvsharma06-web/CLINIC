"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { kindName, typeName } from "@/content/business";
import { dues, incomeByType, kpis, maintenanceDue, milestones, months, renewals } from "@/lib/derive";
import { addMonths, daysBetween, fmtDay, fmtMonthLong, fmtWeekday, inr, monthKey, relDays } from "@/lib/format";
import { canMessage, duesMessage, maintenanceMessage, renewalMessage, waHref } from "@/lib/links";
import { db, useData } from "@/lib/store";
import { useToday } from "@/lib/hooks";
import { ui } from "@/lib/ui";
import type { Client, Data } from "@/lib/types";
import { CardHead, CountUp, Empty, LoadingPage, Tag } from "@/components/ui/bits";
import { Icon } from "@/components/ui/Icon";
import { Mark } from "@/components/shell/Shell";
import { RevenueChart, RevenueTable } from "./RevenueChart";

export function Dashboard() {
  const data = useData();
  const today = useToday();
  if (!data || !today) return <LoadingPage />;
  if (!data.clients.length && !data.payments.length) return <FirstRun today={today} />;
  return <Overview data={data} today={today} />;
}

function Overview({ data, today }: { data: Data; today: string }) {
  const k = useMemo(() => kpis(data, today), [data, today]);
  const rows = useMemo(() => months(data, monthKey(today)), [data, today]);
  const thisM = monthKey(today);
  const delta = k.thisMonth - k.lastToDate;
  const lastLabel = fmtMonthLong(addMonths(thisM, -1)).split(" ")[0];
  const [table, setTable] = useState(false);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 lg:mb-8">
        <div>
          <h1 className="text-[28px] font-semibold leading-tight lg:text-[32px]">Overview</h1>
          <p className="mt-1 text-[15px] text-ink-600">{fmtWeekday(today)} · {k.fy.label}</p>
        </div>
        <div className="flex gap-2">
          <button type="button" className="btn btn-light" onClick={() => ui.openClient()}>
            <Icon name="plus" size={18} />
            Client
          </button>
          <button type="button" className="btn btn-dark" onClick={() => ui.openPayment()}>
            <Icon name="rupee" size={18} />
            Record payment
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Hero: this month */}
        <section className="card rise flex flex-col p-5 lg:col-span-4 lg:p-6" aria-labelledby="h-month">
          <h2 id="h-month" className="text-[15px] font-medium text-ink-600">Earned in {fmtMonthLong(thisM).split(" ")[0]}</h2>
          <p className="mt-2 text-[44px] font-semibold leading-none tracking-[-0.03em] lg:text-[52px]">
            <CountUp value={k.thisMonth} format={inr} />
          </p>
          <p className="mt-3 flex flex-wrap items-center gap-2 text-[15px] text-ink-600">
            <Tag tone={delta > 0 ? "mint" : delta < 0 ? "danger" : "ink"}>
              <Icon name={delta >= 0 ? "arrowUp" : "arrowDown"} size={14} />
              <span className="tnum">{inr(Math.abs(delta))}</span>
            </Tag>
            <span>vs same days of {lastLabel}</span>
          </p>
          <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-ink-100 pt-4 text-[15px] lg:mt-8">
            <div>
              <dt className="text-sm text-ink-600">{lastLabel} total</dt>
              <dd className="tnum font-semibold">{inr(k.lastMonth)}</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-600">Profit {k.fy.label}</dt>
              <dd className="tnum font-semibold">{inr(k.fyProfit)}</dd>
            </div>
          </dl>
        </section>

        {/* 12-month chart */}
        <section className="card rise p-5 lg:col-span-8 lg:p-6" style={{ ["--i" as string]: 1 }}>
          <CardHead title="Income, last 12 months" sub={`${inr(rows.reduce((a, r) => a + r.income, 0))} in total`}>
            <button type="button" className="btn btn-quiet btn-sm -mr-2 -mt-1.5" aria-pressed={table} onClick={() => setTable((t) => !t)}>
              <Icon name={table ? "board" : "table"} size={16} />
              {table ? "Chart" : "Table"}
            </button>
          </CardHead>
          <div className="mt-4">{table ? <RevenueTable rows={rows} /> : <RevenueChart rows={rows} currentKey={thisM} />}</div>
        </section>

        {/* KPI tiles */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-12 xl:grid-cols-5" aria-label="Key numbers">
          <Kpi i={2} label={`Earned ${k.fy.label}`} value={k.fyIncome} sub={`${inr(k.fyExpenses)} expenses`} />
          <Kpi i={3} label="Outstanding" value={k.outstanding} sub={`${k.owingClients} client${k.owingClients === 1 ? " owes" : "s owe"}`} href="/clients/?show=dues" />
          <Kpi i={4} label="Monthly recurring" value={k.mrr} sub={`${k.onPlan} on a plan`} href="/renewals/" />
          <Kpi i={5} label="Pipeline value" value={k.pipeline} sub={`${k.pipelineCount} open deal${k.pipelineCount === 1 ? "" : "s"}`} href="/pipeline/" />
          <Kpi i={6} label="Active clients" value={k.active} sub={`${k.building} in progress · ${k.live} live`} href="/clients/" count className="col-span-2 sm:col-span-1" />
        </section>

        <Dues data={data} />
        <Upcoming data={data} today={today} />
        <ByType data={data} fyStart={k.fy.start} fyEnd={k.fy.end} fyLabel={k.fy.label} />
        <Recent data={data} />
      </div>
    </div>
  );
}

function Kpi({ label, value, sub, href, count, i, className = "" }: { label: string; value: number; sub: string; href?: string; count?: boolean; i: number; className?: string }) {
  const body = (
    <>
      <p className="text-sm font-medium text-ink-600">{label}</p>
      <p className="mt-1.5 text-[26px] font-semibold leading-tight tracking-[-0.02em]">
        <CountUp value={value} format={count ? (n) => String(Math.round(n)) : inr} />
      </p>
      <p className="mt-1 truncate text-sm text-ink-500">{sub}</p>
    </>
  );
  const cls = `card rise block p-4 lg:p-5 ${className}`;
  return href ? (
    <Link href={href} className={`${cls} transition-colors duration-150 hover:border-ink-300`} style={{ ["--i" as string]: i }}>
      {body}
    </Link>
  ) : (
    <div className={cls} style={{ ["--i" as string]: i }}>{body}</div>
  );
}

function RemindLink({ client, text, label = "Remind" }: { client: Client; text: string; label?: string }) {
  if (!canMessage(client)) {
    return (
      <button type="button" className="btn btn-light btn-sm" onClick={() => ui.openClient(client.id)}>
        Add phone
      </button>
    );
  }
  return (
    <a href={waHref(client, text)} target="_blank" rel="noopener noreferrer" className="btn btn-mint btn-sm" aria-label={`${label} ${client.name} on WhatsApp`}>
      <Icon name="whatsapp" size={17} />
      <span className="max-sm:sr-only">{label}</span>
    </a>
  );
}

function Dues({ data }: { data: Data }) {
  const list = useMemo(() => dues(data), [data]);
  return (
    <section className="card rise flex flex-col p-5 lg:col-span-7 lg:p-6" style={{ ["--i" as string]: 7 }}>
      <CardHead title="Unpaid dues" sub={list.length ? "One tap sends a polite WhatsApp reminder." : undefined} href={list.length > 5 ? "/clients/?show=dues" : undefined} />
      {list.length === 0 ? (
        <Empty icon="check" title="Nobody owes you" body="Balances show here once a project is in Building or a client has paid an advance." />
      ) : (
        <ul className="mb-4 mt-3 divide-y divide-ink-100">
          {list.slice(0, 5).map(({ client, money }) => (
            <li key={client.id} className="flex items-center gap-3 py-3">
              <div className="min-w-0 flex-1">
                <Link href={`/client/?id=${encodeURIComponent(client.id)}`} className="block truncate text-[15px] font-semibold hover:underline">
                  {client.name}
                </Link>
                <div className="mt-1.5 flex items-center gap-2.5">
                  <div className="h-1.5 w-24 shrink-0 overflow-hidden rounded-full bg-ink-100 sm:w-32" role="img" aria-label={`${Math.round((money.paid / Math.max(1, money.value)) * 100)}% paid`}>
                    <div className="h-full rounded-full bg-mint-500" style={{ width: `${Math.min(100, (money.paid / Math.max(1, money.value)) * 100)}%` }} />
                  </div>
                  <span className="tnum truncate text-sm text-ink-500">
                    <span className="sm:hidden">{Math.round((money.paid / Math.max(1, money.value)) * 100)}% paid</span>
                    <span className="max-sm:hidden">{inr(money.paid)} of {inr(money.value)}</span>
                  </span>
                </div>
              </div>
              <p className="tnum shrink-0 text-right text-[17px] font-semibold">{inr(money.due)}</p>
              <RemindLink client={client} text={duesMessage(client, money.due, data.profile)} />
            </li>
          ))}
        </ul>
      )}
      {list.length > 0 && (
        <div className="mt-auto flex items-center justify-between gap-3 rounded-xl bg-ink-50 px-4 py-3 text-[15px]">
          <span className="text-ink-600">{list.length} client{list.length === 1 ? "" : "s"} owe in total</span>
          <span className="tnum font-semibold">{inr(list.reduce((a, x) => a + x.money.due, 0))}</span>
        </div>
      )}
    </section>
  );
}

type Item = { key: string; date: string; days: number; title: string; client: Client; action?: React.ReactNode };

function Upcoming({ data, today }: { data: Data; today: string }) {
  const items = useMemo(() => {
    const out: Item[] = [];
    for (const m of milestones(data, today)) {
      out.push({ key: `${m.kind}-${m.client.id}`, date: m.date, days: m.days, title: m.kind === "preview" ? "Free preview" : "Launch", client: m.client });
    }
    for (const r of renewals(data, today)) {
      out.push({
        key: `${r.kind}-${r.client.id}`, date: r.date, days: r.days, client: r.client,
        title: r.kind === "domain" ? `Domain renews${r.client.domain ? ` · ${r.client.domain}` : ""}` : "Hosting renews",
        action: canMessage(r.client) ? (
          <a href={waHref(r.client, renewalMessage(r.client, r.kind, fmtDay(r.date), data.profile))} target="_blank" rel="noopener noreferrer" className="btn btn-quiet btn-sm btn-icon text-mint-700" aria-label={`Tell ${r.client.name} about the renewal on WhatsApp`}>
            <Icon name="whatsapp" size={18} />
          </a>
        ) : undefined,
      });
    }
    const key = monthKey(today);
    for (const m of maintenanceDue(data, today)) {
      if (m.paidThisMonth) continue;
      const due = `${key}-05`;
      out.push({
        key: `mnt-${m.client.id}`, date: due, days: daysBetween(today, due), client: m.client,
        title: `Maintenance ${inr(m.client.monthlyFee)}`,
        action: canMessage(m.client) ? (
          <a href={waHref(m.client, maintenanceMessage(m.client, key, data.profile))} target="_blank" rel="noopener noreferrer" className="btn btn-quiet btn-sm btn-icon text-mint-700" aria-label={`Remind ${m.client.name} about maintenance on WhatsApp`}>
            <Icon name="whatsapp" size={18} />
          </a>
        ) : undefined,
      });
    }
    return out.sort((a, b) => a.days - b.days);
  }, [data, today]);

  return (
    <section className="card rise p-5 lg:col-span-5 lg:p-6" style={{ ["--i" as string]: 8 }}>
      <CardHead title="Coming up" sub="Previews and launches this week, renewals in 30 days" href="/renewals/" linkLabel="Renewals" />
      {items.length === 0 ? (
        <Empty icon="calendar" title="Nothing due" body="Add preview, launch and renewal dates to clients to see them here." />
      ) : (
        <ul className="mt-3 divide-y divide-ink-100">
          {items.slice(0, 6).map((it) => (
            <li key={it.key} className="flex items-center gap-3 py-2.5">
              <div className={`grid w-12 shrink-0 place-items-center rounded-xl py-1.5 text-center ${it.days < 0 ? "bg-danger-bg text-danger" : it.days <= 3 ? "bg-warn-bg text-warn" : "bg-ink-100 text-ink-700"}`}>
                <span className="tnum text-[17px] font-semibold leading-none">{it.date.slice(8, 10)}</span>
                <span className="mt-0.5 text-[11px] font-medium uppercase leading-none tracking-wide">{fmtDay(it.date).split(" ")[1]}</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] font-medium">{it.title}</p>
                <p className="flex min-w-0 gap-1 text-sm text-ink-500">
                  <Link href={`/client/?id=${encodeURIComponent(it.client.id)}`} className="truncate hover:underline">{it.client.name}</Link>
                  <span aria-hidden>·</span>
                  <span className={`shrink-0 ${it.days < 0 ? "font-medium text-danger" : ""}`}>{it.days < 0 ? `${-it.days}d late` : relDays(it.days)}</span>
                </p>
              </div>
              {it.action}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ByType({ data, fyStart, fyEnd, fyLabel }: { data: Data; fyStart: string; fyEnd: string; fyLabel: string }) {
  const [all, setAll] = useState(false);
  const list = useMemo(() => incomeByType(data, all ? "0000-01-01" : fyStart, all ? "9999-12-31" : fyEnd), [data, all, fyStart, fyEnd]);
  const total = list.reduce((a, x) => a + x.amount, 0);
  const max = Math.max(1, ...list.map((x) => x.amount));
  return (
    <section className="card rise p-5 lg:col-span-5 lg:p-6" style={{ ["--i" as string]: 9 }}>
      <CardHead title="Income by business type" sub={`${inr(total)} ${all ? "all time" : `in ${fyLabel}`}`}>
        <div className="-mr-1 -mt-1 flex shrink-0 gap-1" role="group" aria-label="Period">
          <button type="button" className="chip" aria-pressed={!all} onClick={() => setAll(false)}>{fyLabel.replace("FY ", "FY")}</button>
          <button type="button" className="chip" aria-pressed={all} onClick={() => setAll(true)}>All</button>
        </div>
      </CardHead>
      {list.length === 0 ? (
        <Empty icon="rupee" title="No income yet" body="Record a payment and it's split by client type here." />
      ) : (
        <ul className="mt-5 space-y-4">
          {list.map((x, i) => (
            <li key={x.type}>
              <div className="flex items-baseline justify-between gap-3 text-[15px]">
                <span className="font-medium">{typeName(x.type)}</span>
                <span className="tnum">
                  <span className="font-semibold">{inr(x.amount)}</span>
                  <span className="ml-2 inline-block w-10 text-right text-sm text-ink-500">{Math.round((x.amount / total) * 100)}%</span>
                </span>
              </div>
              <div className="mt-1.5 h-2.5 rounded-full bg-ink-100">
                <div className="bar-grow-x h-full rounded-full bg-ink-800" style={{ width: `${(x.amount / max) * 100}%`, ["--i" as string]: i }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Recent({ data }: { data: Data }) {
  const names = useMemo(() => new Map(data.clients.map((c) => [c.id, c])), [data.clients]);
  const list = useMemo(
    () => [...data.payments].sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)).slice(0, 6),
    [data.payments],
  );
  return (
    <section className="card rise p-5 lg:col-span-7 lg:p-6" style={{ ["--i" as string]: 10 }}>
      <CardHead title="Recent payments" href="/payments/" />
      {list.length === 0 ? (
        <Empty icon="wallet" title="No payments yet" body="Advances, finals and monthly fees land here.">
          <button type="button" className="btn btn-dark" onClick={() => ui.openPayment()}>Record payment</button>
        </Empty>
      ) : (
        <ul className="mt-3 divide-y divide-ink-100">
          {list.map((p) => {
            const c = names.get(p.clientId);
            return (
              <li key={p.id} className="flex items-center gap-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-medium">{c?.name ?? "Deleted client"}</p>
                  <p className="text-sm text-ink-500">{fmtDay(p.date)} · {kindName(p.kind)}</p>
                </div>
                <p className="tnum text-[15px] font-semibold">{inr(p.amount)}</p>
                <Link href={`/receipt/?id=${encodeURIComponent(p.id)}`} className="btn btn-quiet btn-sm btn-icon -mr-2" aria-label={`Receipt for ${inr(p.amount)} from ${c?.name ?? "client"}`}>
                  <Icon name="receipt" size={18} />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function FirstRun({ today }: { today: string }) {
  return (
    <div className="mx-auto max-w-[720px] pt-4 lg:pt-10">
      <div className="card rise overflow-hidden">
        <div className="p-6 sm:p-10">
          <Mark size={44} />
          <h1 className="mt-6 text-[30px] font-semibold leading-tight sm:text-[36px]">Your business, in one place</h1>
          <p className="mt-2 max-w-[48ch] text-[17px] text-ink-600">
            Clients, money in, dues and renewals for {db.get().profile.brand}. Start with your first client.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <button type="button" className="btn btn-dark" onClick={() => ui.openClient()}>
              <Icon name="plus" size={18} />
              Add your first client
            </button>
            <button
              type="button"
              className="btn btn-light"
              onClick={() => {
                db.loadSample(today);
                ui.toast("Sample data loaded. Clear it any time from the banner.");
              }}
            >
              <Icon name="sparkle" size={18} />
              Load sample data
            </button>
            <Link href="/settings/#backup" className="btn btn-quiet">
              <Icon name="upload" size={18} />
              Import a backup
            </Link>
          </div>
        </div>
        <ol className="grid border-t border-ink-100 bg-ink-50 sm:grid-cols-3">
          {[
            ["Add a client", "Package, price, add-ons and dates."],
            ["Record payments", "Advance at preview, balance at launch."],
            ["Back up weekly", "Data lives only on this device."],
          ].map(([t, b], i) => (
            <li key={t} className="flex gap-3 border-ink-100 p-5 max-sm:border-t sm:border-l sm:first:border-l-0">
              <span className="tnum grid size-7 shrink-0 place-items-center rounded-full bg-white text-sm font-semibold ring-1 ring-ink-200">{i + 1}</span>
              <span>
                <span className="block text-[15px] font-semibold">{t}</span>
                <span className="block text-sm text-ink-600">{b}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-4 flex items-center justify-center gap-2 text-sm text-ink-500">
        <Icon name="lock" size={15} />
        Stored in this browser only. Nothing is uploaded.
      </p>
    </div>
  );
}

