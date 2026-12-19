"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useDeferredValue, useMemo, useState } from "react";
import { businessTypes, packageName, typeName, type Stage } from "@/content/business";
import { moneyMap, type Money } from "@/lib/derive";
import { inr } from "@/lib/format";
import { useData } from "@/lib/store";
import { ui } from "@/lib/ui";
import { Empty, LoadingPage, PageHeader, StagePill } from "@/components/ui/bits";
import { Icon } from "@/components/ui/Icon";

const FILTERS = [
  { id: "all", name: "All" },
  { id: "active", name: "Active" },
  { id: "open", name: "Leads" },
  { id: "dues", name: "Owes money" },
  { id: "live", name: "Live" },
  { id: "lost", name: "Lost" },
] as const;
type Filter = (typeof FILTERS)[number]["id"];
const MATCH: Record<Exclude<Filter, "all" | "dues">, Stage[]> = {
  active: ["preview", "building", "live", "maintenance"],
  open: ["lead", "call"],
  live: ["live", "maintenance"],
  lost: ["lost"],
};
const SORTS = [
  { id: "recent", name: "Recent first" },
  { id: "name", name: "Name A–Z" },
  { id: "due", name: "Most due" },
  { id: "value", name: "Highest value" },
] as const;
type Sort = (typeof SORTS)[number]["id"];

export function ClientList() {
  const data = useData();
  const params = useSearchParams();
  const initial = params.get("show");
  const [filter, setFilter] = useState<Filter>(FILTERS.some((f) => f.id === initial) ? (initial as Filter) : "all");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState<Sort>(initial === "dues" ? "due" : "recent");
  const [q, setQ] = useState("");
  const query = useDeferredValue(q.trim().toLowerCase());

  const mm = useMemo(() => (data ? moneyMap(data) : new Map<string, Money>()), [data]);
  const list = useMemo(() => {
    if (!data) return [];
    const out = data.clients.filter((c) => {
      if (filter === "dues" ? !((mm.get(c.id)?.due ?? 0) > 0) : filter !== "all" && !MATCH[filter].includes(c.status)) return false;
      if (type !== "all" && c.type !== type) return false;
      if (query && ![c.name, c.contact, c.area, c.phone, c.domain, c.notes].some((s) => s.toLowerCase().includes(query))) return false;
      return true;
    });
    const by: Record<Sort, (a: (typeof out)[0], b: (typeof out)[0]) => number> = {
      recent: (a, b) => b.updatedAt.localeCompare(a.updatedAt),
      name: (a, b) => a.name.localeCompare(b.name),
      due: (a, b) => (mm.get(b.id)?.due ?? 0) - (mm.get(a.id)?.due ?? 0),
      value: (a, b) => (mm.get(b.id)?.value ?? 0) - (mm.get(a.id)?.value ?? 0),
    };
    return out.sort(by[sort]);
  }, [data, filter, type, query, sort, mm]);

  if (!data) return <LoadingPage />;
  const total = data.clients.length;
  const dueSum = list.reduce((a, c) => a + (mm.get(c.id)?.due ?? 0), 0);

  return (
    <div>
      <PageHeader title="Clients" sub={total ? `${total} client${total === 1 ? "" : "s"}${dueSum ? ` · ${inr(dueSum)} outstanding in this view` : ""}` : "Everyone you've pitched, built for or maintain."}>
        <button type="button" className="btn btn-dark" onClick={() => ui.openClient()}>
          <Icon name="plus" size={18} />
          New client
        </button>
      </PageHeader>

      {total === 0 ? (
        <div className="card">
          <Empty icon="users" title="No clients yet" body="Add the first business you're talking to. Only the name is required.">
            <button type="button" className="btn btn-dark" onClick={() => ui.openClient()}>Add your first client</button>
          </Empty>
        </div>
      ) : (
        <>
          <div className="mb-4 space-y-3">
            <div className="flex flex-col gap-2 sm:flex-row">
              <label className="relative block sm:flex-1 lg:max-w-[380px]">
                <span className="sr-only">Search clients</span>
                <Icon name="search" size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
                <input
                  type="search"
                  data-search
                  className="input pl-10"
                  placeholder="Search name, contact, area…"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                />
              </label>
              <div className="grid grid-cols-2 gap-2 sm:ml-auto sm:flex">
                <select aria-label="Business type" className="input sm:w-40" value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="all">All types</option>
                  {businessTypes.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
                <select aria-label="Sort" className="input sm:w-52" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                  {SORTS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
            </div>
            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter by stage">
              {FILTERS.map((f) => (
                <button key={f.id} type="button" className="chip" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                  {f.name}
                </button>
              ))}
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="hidden grid-cols-[minmax(0,1fr)_150px_110px_120px_120px_28px] gap-4 border-b border-ink-100 bg-ink-50 px-5 py-2.5 text-sm font-medium text-ink-600 lg:grid" aria-hidden>
              <span>Business</span>
              <span>Stage</span>
              <span>Package</span>
              <span className="text-right">Value</span>
              <span className="text-right">Outstanding</span>
              <span />
            </div>
            {list.length === 0 ? (
              <Empty icon="search" title="No matches" body="Try another search or filter.">
                <button type="button" className="btn btn-light" onClick={() => { setQ(""); setFilter("all"); setType("all"); }}>Clear filters</button>
              </Empty>
            ) : (
              <ul className="divide-y divide-ink-100">
                {list.map((c) => {
                  const m = mm.get(c.id)!;
                  return (
                    <li key={c.id}>
                      <Link
                        href={`/client/?id=${encodeURIComponent(c.id)}`}
                        className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 px-4 py-3.5 transition-colors duration-150 hover:bg-ink-50 sm:px-5 lg:grid-cols-[minmax(0,1fr)_150px_110px_120px_120px_28px]"
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-[15px] font-semibold">
                            {c.name}
                            {c.sample && <span className="ml-2 align-middle text-xs font-medium text-warn">Sample</span>}
                          </span>
                          <span className="block truncate text-sm text-ink-500">
                            {typeName(c.type)}{c.area ? ` · ${c.area}` : ""}{c.contact ? ` · ${c.contact}` : ""}
                          </span>
                        </span>
                        <span className="justify-self-end lg:justify-self-start"><StagePill stage={c.status} /></span>
                        <span className="hidden text-[15px] text-ink-700 lg:block">{packageName(c.packageId)}</span>
                        <span className="tnum hidden text-right text-[15px] lg:block">{inr(m.value)}</span>
                        <span className={`tnum col-span-2 text-sm lg:col-span-1 lg:text-right lg:text-[15px] ${m.due ? "font-semibold text-ink-950" : "text-ink-400"}`}>
                          <span className="lg:hidden">{inr(m.value)} · </span>
                          {m.due ? <>{inr(m.due)}<span className="lg:hidden"> due</span></> : <><span className="lg:hidden">nothing due</span><span className="hidden lg:inline">—</span></>}
                        </span>
                        <Icon name="chevronRight" size={18} className="hidden text-ink-300 transition-colors group-hover:text-ink-600 lg:block" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}
