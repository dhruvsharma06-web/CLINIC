"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { stages, typeName, type Stage } from "@/content/business";
import { moneyMap, type Money } from "@/lib/derive";
import { daysBetween, fmtDay, inr, inrCompact, relDays } from "@/lib/format";
import { db, useData } from "@/lib/store";
import { useReducedMotion, useToday } from "@/lib/hooks";
import { ui } from "@/lib/ui";
import type { Client } from "@/lib/types";
import { Empty, LoadingPage, PageHeader, StageDot, Tag } from "@/components/ui/bits";
import { Icon } from "@/components/ui/Icon";

type Drag = { id: string; from: Stage; x: number; y: number; dx: number; dy: number; w: number; over: Stage | null };

function move(c: Client, to: Stage) {
  if (c.status === to) return;
  const from = c.status;
  db.setStatus(c.id, to);
  ui.toast(`${c.name} → ${stages.find((s) => s.id === to)?.name}`, () => db.setStatus(c.id, from));
}

function CardBody({ c, m, today }: { c: Client; m: Money; today: string }) {
  const next =
    c.previewDate && ["lead", "call"].includes(c.status) ? { k: "Preview", d: c.previewDate }
    : c.launchDate && ["preview", "building"].includes(c.status) ? { k: "Launch", d: c.launchDate }
    : null;
  const days = next ? daysBetween(today, next.d) : 0;
  return (
    <>
      <p className="truncate text-[15px] font-semibold leading-snug">{c.name}</p>
      <p className="truncate text-sm text-ink-500">{typeName(c.type)}{c.area ? ` · ${c.area}` : ""}</p>
      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        <span className="tnum text-sm font-semibold text-ink-900">{inr(m.value)}</span>
        {m.due > 0 && <Tag tone="warn"><span className="tnum">{inr(m.due)} due</span></Tag>}
        {c.plan !== "none" && c.monthlyFee > 0 && ["live", "maintenance"].includes(c.status) && <Tag tone="mint"><span className="tnum">{inr(c.monthlyFee)}/mo</span></Tag>}
      </div>
      {next && (
        <p className={`mt-2 flex items-center gap-1.5 text-[13px] ${days < 0 ? "text-danger" : days <= 3 ? "text-warn" : "text-ink-500"}`}>
          <Icon name="calendar" size={14} />
          {next.k} {fmtDay(next.d)} · {days < 0 ? `${-days}d late` : relDays(days)}
        </p>
      )}
    </>
  );
}

export function Board() {
  const data = useData();
  const today = useToday();
  const router = useRouter();
  const reduce = useReducedMotion();
  const [drag, setDrag] = useState<Drag | null>(null);
  const [interacted, setInteracted] = useState(false);
  const [showLost, setShowLost] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const pending = useRef<{ id: string; from: Stage; sx: number; sy: number; el: HTMLElement } | null>(null);
  const suppressClick = useRef(false);
  const dragRef = useRef<Drag | null>(null);
  useEffect(() => {
    dragRef.current = drag;
  });

  const mm = useMemo(() => (data ? moneyMap(data) : new Map<string, Money>()), [data]);
  const cols = useMemo(() => {
    const by = new Map<Stage, Client[]>(stages.map((s) => [s.id, []]));
    for (const c of data?.clients ?? []) by.get(c.status)?.push(c);
    for (const list of by.values()) list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    return by;
  }, [data]);

  // Pointer-driven drag (mouse/pen only; touch uses the stage select on each card).
  useEffect(() => {
    const colAt = (x: number, y: number) =>
      (document.elementsFromPoint(x, y).find((el) => (el as HTMLElement).dataset?.col) as HTMLElement | undefined)?.dataset.col as Stage | undefined;
    const onMove = (e: PointerEvent) => {
      const p = pending.current;
      if (!p) return;
      const d = dragRef.current;
      if (!d) {
        if (Math.hypot(e.clientX - p.sx, e.clientY - p.sy) < 5) return;
        const r = p.el.getBoundingClientRect();
        setDrag({ id: p.id, from: p.from, x: e.clientX, y: e.clientY, dx: p.sx - r.left, dy: p.sy - r.top, w: r.width, over: p.from });
        document.body.style.cursor = "grabbing";
        document.body.style.userSelect = "none";
        return;
      }
      const sc = scroller.current;
      if (sc) {
        const r = sc.getBoundingClientRect();
        if (e.clientX > r.right - 64) sc.scrollLeft += 14;
        else if (e.clientX < r.left + 64) sc.scrollLeft -= 14;
      }
      setDrag({ ...d, x: e.clientX, y: e.clientY, over: colAt(e.clientX, e.clientY) ?? null });
    };
    const end = (commit: boolean) => {
      const d = dragRef.current;
      pending.current = null;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      if (!d) return;
      suppressClick.current = true;
      setTimeout(() => (suppressClick.current = false), 0);
      setDrag(null);
      if (commit && d.over && d.over !== d.from) {
        const c = db.get().clients.find((x) => x.id === d.id);
        if (c) {
          setInteracted(true);
          move(c, d.over);
        }
      }
    };
    const onUp = () => end(true);
    const onCancel = () => end(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && dragRef.current) end(false);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!data || !today) return <LoadingPage />;
  const dragged = drag ? data.clients.find((c) => c.id === drag.id) : undefined;
  const visible = stages.filter((s) => s.id !== "lost" || showLost);
  const open = ["lead", "call", "preview"].reduce((a, s) => a + (cols.get(s as Stage) ?? []).reduce((x, c) => x + (mm.get(c.id)?.value ?? 0), 0), 0);

  return (
    <div>
      <PageHeader
        title="Pipeline"
        sub={data.clients.length ? <>{inr(open)} in open deals · <span className="hidden lg:inline">drag cards between stages</span><span className="lg:hidden">change a stage from the card</span></> : undefined}
      >
        <button type="button" className="chip" aria-pressed={showLost} onClick={() => setShowLost((v) => !v)}>
          Show lost ({cols.get("lost")?.length ?? 0})
        </button>
        <button type="button" className="btn btn-dark" onClick={() => ui.openClient()}>
          <Icon name="plus" size={18} />
          New lead
        </button>
      </PageHeader>

      {data.clients.length === 0 ? (
        <div className="card">
          <Empty icon="board" title="No deals yet" body="Every business you talk to starts as a Lead. Move them along as the work moves.">
            <button type="button" className="btn btn-dark" onClick={() => ui.openClient()}>Add a lead</button>
          </Empty>
        </div>
      ) : (
        <div ref={scroller} className="-mx-4 flex items-start snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:-mx-10 lg:snap-none lg:px-10">
          {visible.map((s) => {
            const list = cols.get(s.id) ?? [];
            const sum = list.reduce((a, c) => a + (mm.get(c.id)?.value ?? 0), 0);
            const over = drag?.over === s.id && drag.from !== s.id;
            return (
              <section
                key={s.id}
                data-col={s.id}
                aria-labelledby={`col-${s.id}`}
                className={`flex w-[84vw] max-w-[300px] shrink-0 snap-start flex-col rounded-2xl p-2 transition-colors duration-150 sm:w-[272px] ${over ? "bg-mint-50 ring-2 ring-mint-400" : "bg-ink-100/80"}`}
              >
                <header className="flex items-center gap-2 px-2 pb-2.5 pt-1.5">
                  <StageDot stage={s.id} />
                  <h2 id={`col-${s.id}`} className="text-[15px] font-semibold">{s.name}</h2>
                  <span className="tnum rounded-full bg-white px-2 text-[13px] font-medium text-ink-600">{list.length}</span>
                  <span className="tnum ml-auto text-[13px] text-ink-500">{sum ? inrCompact(sum) : ""}</span>
                </header>
                <ul className="flex min-h-24 flex-1 flex-col gap-2">
                  {list.map((c) => (
                    <motion.li
                      key={c.id}
                      layout={interacted && !reduce ? "position" : false}
                      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                      data-dragging={drag?.id === c.id || undefined}
                      className="group relative rounded-xl border border-ink-200/80 bg-white transition-[border-color,opacity] duration-150 hover:border-ink-300"
                    >
                      <div
                        className="cursor-pointer p-3.5 pb-2 lg:cursor-grab"
                        onPointerDown={(e) => {
                          if (e.pointerType === "touch" || e.button !== 0) return;
                          if ((e.target as HTMLElement).closest("select,button,a")) return;
                          pending.current = { id: c.id, from: c.status, sx: e.clientX, sy: e.clientY, el: e.currentTarget.parentElement as HTMLElement };
                        }}
                        onClick={(e) => {
                          if (suppressClick.current || (e.target as HTMLElement).closest("select,button,a")) return;
                          router.push(`/client/?id=${encodeURIComponent(c.id)}`);
                        }}
                      >
                        <CardBody c={c} m={mm.get(c.id)!} today={today} />
                      </div>
                      <div className="flex items-center gap-1 border-t border-ink-100 px-2 py-1">
                        <label className="relative min-w-0 flex-1">
                          <span className="sr-only">Stage for {c.name}</span>
                          <select
                            className="h-9 w-full cursor-pointer appearance-none rounded-lg bg-transparent pl-1.5 pr-6 text-[13px] font-medium text-ink-600 hover:bg-ink-50 focus-visible:bg-ink-50 pointer-coarse:h-11"
                            value={c.status}
                            onChange={(e) => {
                              setInteracted(true);
                              move(c, e.target.value as Stage);
                            }}
                          >
                            {stages.map((o) => <option key={o.id} value={o.id}>Move to: {o.name}</option>)}
                          </select>
                          <Icon name="chevronDown" size={14} className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-ink-400" />
                        </label>
                        <Link href={`/client/?id=${encodeURIComponent(c.id)}`} className="btn btn-quiet btn-sm btn-icon w-9 text-ink-500" aria-label={`Open ${c.name}`}>
                          <Icon name="chevronRight" size={16} />
                        </Link>
                      </div>
                    </motion.li>
                  ))}
                  {list.length === 0 && (
                    <li className="grid flex-1 place-items-center rounded-xl border border-dashed border-ink-300/70 px-3 py-6 text-center text-sm text-ink-500">
                      {s.id === "lead" ? "New enquiries land here" : "Drop a card here"}
                    </li>
                  )}
                </ul>
              </section>
            );
          })}
        </div>
      )}

      {drag && dragged && (
        <div className="drag-ghost rounded-xl border border-ink-200 bg-white p-3.5" style={{ left: drag.x - drag.dx, top: drag.y - drag.dy, width: drag.w }} aria-hidden>
          <CardBody c={dragged} m={mm.get(dragged.id)!} today={today} />
        </div>
      )}
    </div>
  );
}
