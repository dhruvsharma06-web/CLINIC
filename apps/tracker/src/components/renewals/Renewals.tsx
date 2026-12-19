"use client";

import Link from "next/link";
import { useMemo } from "react";
import { planName } from "@/content/business";
import { maintenanceDue, renewals, type Renewal } from "@/lib/derive";
import { fmtDate, fmtDay, fmtMonthLong, inr, monthKey, relDays } from "@/lib/format";
import { canMessage, maintenanceMessage, renewalMessage, waHref } from "@/lib/links";
import { db, useData } from "@/lib/store";
import { useToday } from "@/lib/hooks";
import { ui } from "@/lib/ui";
import { CardHead, Empty, LoadingPage, PageHeader, Tag } from "@/components/ui/bits";
import { Icon } from "@/components/ui/Icon";

const nextYear = (d: string) => `${Number(d.slice(0, 4)) + 1}${d.slice(4)}`.replace(/-02-29$/, "-02-28");

function markRenewed(r: Renewal) {
  const field = r.kind === "domain" ? "domainRenewal" : "hostingRenewal";
  const before = r.client[field];
  const next = nextYear(before);
  db.saveClient({ ...r.client, [field]: next });
  ui.toast(`${r.kind === "domain" ? "Domain" : "Hosting"} for ${r.client.name} now renews ${fmtDate(next)}`, () => {
    const c = db.get().clients.find((x) => x.id === r.client.id);
    if (c) db.saveClient({ ...c, [field]: before });
  });
}

export function Renewals() {
  const data = useData();
  const today = useToday();
  const all = useMemo(() => (data && today ? renewals(data, today, 400, 365) : []), [data, today]);
  const plans = useMemo(() => (data && today ? maintenanceDue(data, today) : []), [data, today]);
  if (!data || !today) return <LoadingPage />;

  const key = monthKey(today);
  const collected = plans.filter((p) => p.paidThisMonth).reduce((a, p) => a + p.client.monthlyFee, 0);
  const expected = plans.reduce((a, p) => a + p.client.monthlyFee, 0);
  const groups = [
    { id: "overdue", title: "Overdue", items: all.filter((r) => r.days < 0) },
    { id: "soon", title: "Next 30 days", items: all.filter((r) => r.days >= 0 && r.days <= 30) },
    { id: "later", title: "Later this year", items: all.filter((r) => r.days > 30) },
  ].filter((g) => g.items.length);

  return (
    <div>
      <PageHeader title="Renewals" sub="Monthly plans and yearly domain and hosting dates." />
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-5">
        <section className="card rise p-5 lg:col-span-2 lg:p-6">
          <CardHead title={`Maintenance · ${fmtMonthLong(key).split(" ")[0]}`} sub={expected ? `${inr(collected)} of ${inr(expected)} collected` : undefined} />
          {expected > 0 && (
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-ink-100" role="img" aria-label={`${Math.round((collected / expected) * 100)}% collected`}>
              <div className="bar-grow-x h-full rounded-full bg-mint-500" style={{ width: `${(collected / expected) * 100}%` }} />
            </div>
          )}
          {plans.length === 0 ? (
            <Empty icon="refresh" title="No monthly plans yet" body="Set a Care or Grow plan with a monthly fee on a live client." />
          ) : (
            <ul className="mt-4 divide-y divide-ink-100">
              {plans.map(({ client, paidThisMonth, last }) => (
                <li key={client.id} className="flex items-center gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <Link href={`/client/?id=${encodeURIComponent(client.id)}`} className="block truncate text-[15px] font-semibold hover:underline">{client.name}</Link>
                    <p className="truncate text-sm text-ink-500">
                      {planName(client.plan)} · <span className="tnum">{inr(client.monthlyFee)}/mo</span>
                      {last && ` · last ${fmtDay(last)}`}
                    </p>
                  </div>
                  {paidThisMonth ? (
                    <Tag tone="mint"><Icon name="check" size={14} />Paid</Tag>
                  ) : (
                    <div className="flex gap-1.5">
                      <button type="button" className="btn btn-light btn-sm" onClick={() => ui.openPayment({ clientId: client.id })}>Log</button>
                      {canMessage(client) && (
                        <a href={waHref(client, maintenanceMessage(client, key, data.profile))} target="_blank" rel="noopener noreferrer" className="btn btn-mint btn-sm" aria-label={`Remind ${client.name} on WhatsApp`}>
                          <Icon name="whatsapp" size={17} />
                          Remind
                        </a>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card rise p-5 lg:col-span-3 lg:p-6" style={{ ["--i" as string]: 1 }}>
          <CardHead title="Domains and hosting" sub="Mark renewed to roll the date on by a year." />
          {groups.length === 0 ? (
            <Empty icon="globe" title="No renewal dates" body="Add domain and hosting renewal dates when a site goes live." />
          ) : (
            groups.map((g) => (
              <div key={g.id} className="mt-5">
                <h3 className={`text-sm font-semibold ${g.id === "overdue" ? "text-danger" : "text-ink-600"}`}>{g.title}</h3>
                <ul className="mt-1 divide-y divide-ink-100">
                  {g.items.map((r) => (
                    <li key={`${r.kind}-${r.client.id}`} className="flex items-center gap-3 py-3">
                      <span className={`grid size-10 shrink-0 max-sm:hidden place-items-center rounded-xl ${r.days < 0 ? "bg-danger-bg text-danger" : r.days <= 30 ? "bg-warn-bg text-warn" : "bg-ink-100 text-ink-600"}`}>
                        <Icon name={r.kind === "domain" ? "globe" : "server"} size={19} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[15px] font-semibold">
                          {r.kind === "domain" ? r.client.domain || "Domain" : "Hosting"}
                          <span className="font-normal text-ink-500 max-sm:hidden"> · {r.client.name}</span>
                        </p>
                        <p className="truncate text-sm text-ink-500 sm:hidden">{r.client.name}</p>
                        <p className="tnum truncate text-sm text-ink-500">
                          <span className="sm:hidden">{fmtDay(r.date)}</span><span className="max-sm:hidden">{fmtDate(r.date)}</span> · <span className={r.days < 0 ? "font-medium text-danger" : ""}>{r.days < 0 ? `${-r.days}d overdue` : relDays(r.days)}</span>
                        </p>
                      </div>
                      <div className="flex shrink-0 gap-1.5">
                        {canMessage(r.client) && r.days <= 30 && (
                          <a href={waHref(r.client, renewalMessage(r.client, r.kind, fmtDay(r.date), data.profile))} target="_blank" rel="noopener noreferrer" className="btn btn-quiet btn-sm btn-icon text-mint-700" aria-label={`Tell ${r.client.name} about the renewal on WhatsApp`}>
                            <Icon name="whatsapp" size={18} />
                          </a>
                        )}
                        <button type="button" className="btn btn-light btn-sm" onClick={() => markRenewed(r)} aria-label={`Mark ${r.kind} for ${r.client.name} renewed`}>
                          Renewed
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  );
}
