"use client";

import { useEffect, useRef, useState } from "react";
import { fmtMonth, fmtMonthLong, inr, inrCompact } from "@/lib/format";
import type { MonthRow } from "@/lib/derive";

/** Round a max value up to a "nice" axis top with 3 equal steps. */
function niceTop(max: number) {
  if (max <= 0) return { top: 3000, step: 1000 };
  const raw = max / 3;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => s >= raw)!;
  return { top: step * 3, step };
}

/**
 * 12-month income columns. Past months recede in grey, the current month carries the accent.
 * Hover/focus a month for income, expenses and profit; a table view carries every value too.
 */
export function RevenueChart({ rows, currentKey }: { rows: MonthRow[]; currentKey: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const H = w < 520 ? 210 : 250;
  const m = { l: 44, r: 8, t: 26, b: 28 };
  const iw = Math.max(0, w - m.l - m.r);
  const ih = H - m.t - m.b;
  const { top, step } = niceTop(Math.max(...rows.map((r) => r.income)));
  const band = iw / rows.length;
  const bw = Math.min(28, Math.max(8, band * 0.56));
  const y = (v: number) => m.t + ih - (v / top) * ih;
  const maxI = rows.reduce((bi, r, i) => (r.income > rows[bi].income ? i : bi), 0);
  const curI = rows.findIndex((r) => r.key === currentKey);
  const shown = active ?? (focused ? curI : null);
  const label = (i: number) => {
    const r = rows[i];
    return `${fmtMonthLong(r.key)}: ${inr(r.income)} earned from ${r.count} payment${r.count === 1 ? "" : "s"}, ${inr(r.expenses)} spent, ${inr(r.income - r.expenses)} profit`;
  };

  const bar = (x: number, yTop: number, bw: number, base: number) => {
    const h = base - yTop;
    if (h <= 0) return "";
    const r = Math.min(4, h, bw / 2);
    return `M${x},${base}V${yTop + r}Q${x},${yTop} ${x + r},${yTop}H${x + bw - r}Q${x + bw},${yTop} ${x + bw},${yTop + r}V${base}Z`;
  };

  const onMove = (e: React.PointerEvent) => {
    const rect = box.current!.getBoundingClientRect();
    const i = Math.floor((e.clientX - rect.left - m.l) / band);
    setActive(i >= 0 && i < rows.length ? i : null);
  };

  const tip = shown !== null && w > 0 ? rows[shown] : null;
  const tipX = shown !== null ? m.l + band * shown + band / 2 : 0;

  return (
    <div
      ref={box}
      className="relative rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-mint-600 focus-visible:ring-offset-4"
      style={{ height: H }}
      tabIndex={0}
      role="group"
      aria-roledescription="chart"
      aria-label="Income per month, last 12 months. Use left and right arrow keys to read each month."
      onPointerMove={onMove}
      onPointerLeave={() => setActive(null)}
      onFocus={() => setFocused(true)}
      onBlur={() => {
        setFocused(false);
        setActive(null);
      }}
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Home" && e.key !== "End") return;
        e.preventDefault();
        const cur = shown ?? curI;
        const next = e.key === "Home" ? 0 : e.key === "End" ? rows.length - 1 : cur + (e.key === "ArrowRight" ? 1 : -1);
        setActive(Math.max(0, Math.min(rows.length - 1, next)));
      }}
    >
      {w > 0 && (
        <svg width={w} height={H} className="block" aria-hidden>
          {[0, 1, 2, 3].map((k) => (
            <g key={k}>
              <line x1={m.l} x2={w - m.r} y1={y(step * k)} y2={y(step * k)} stroke={k === 0 ? "var(--ink-300)" : "var(--ink-100)"} strokeWidth={1} />
              <text x={m.l - 8} y={y(step * k)} dy="0.32em" textAnchor="end" className="tnum fill-ink-500 text-[12px]">
                {k === 0 ? "₹0" : inrCompact(step * k)}
              </text>
            </g>
          ))}
          {rows.map((r, i) => {
            const x = m.l + band * i + (band - bw) / 2;
            const cur = i === curI;
            const on = shown === i;
            return (
              <g key={r.key}>
                {on && <rect x={m.l + band * i + 2} y={m.t - 6} width={band - 4} height={ih + 6} rx={8} fill="var(--ink-50)" />}
                <path
                  d={bar(x, y(r.income), bw, y(0))}
                  className="bar-grow"
                  style={{ ["--i" as string]: i, transition: "fill 150ms ease" }}
                  fill={cur ? "var(--mint-600)" : on ? "var(--ink-600)" : "var(--ink-400)"}
                />
                {(cur || i === maxI) && r.income > 0 && (
                  <text x={i === rows.length - 1 && band < 44 ? x + bw : x + bw / 2} y={y(r.income) - 7} textAnchor={i === rows.length - 1 && band < 44 ? "end" : "middle"} className={`tnum text-[12px] font-semibold ${cur ? "fill-ink-950" : "fill-ink-600"}`}>
                    {inrCompact(r.income)}
                  </text>
                )}
                {(band >= 34 || (rows.length - 1 - i) % 2 === 0) && (
                  <text x={m.l + band * i + band / 2} y={H - 8} textAnchor="middle" className={`text-[12px] ${cur ? "fill-ink-950 font-semibold" : "fill-ink-500"}`}>
                    {fmtMonth(r.key)}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      )}
      {tip && (
        <div
          className="pointer-events-none absolute z-10 w-[188px] rounded-xl bg-ink-950 px-3.5 py-3 text-[13px] text-white shadow-[var(--shadow-pop)]"
          style={{ left: Math.min(Math.max(tipX - 94, 0), w - 188), top: 0 }}
        >
          <p className="font-semibold">{fmtMonthLong(tip.key)}</p>
          <dl className="tnum mt-1.5 space-y-1">
            <div className="flex justify-between gap-3"><dt className="text-ink-300">Earned</dt><dd className="font-semibold">{inr(tip.income)}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-ink-300">Expenses</dt><dd>{inr(tip.expenses)}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-ink-300">Profit</dt><dd>{inr(tip.income - tip.expenses)}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-ink-300">Payments</dt><dd>{tip.count}</dd></div>
          </dl>
        </div>
      )}
      <p className="sr-only" aria-live="polite">{shown !== null ? label(shown) : ""}</p>
    </div>
  );
}

export function RevenueTable({ rows }: { rows: MonthRow[] }) {
  return (
    <div className="max-h-[300px] overflow-auto rounded-xl border border-ink-200">
      <table className="tnum w-full text-left text-[15px]">
        <caption className="sr-only">Income, expenses and profit per month</caption>
        <thead className="sticky top-0 bg-ink-50 text-sm text-ink-600">
          <tr>
            <th scope="col" className="px-3 py-2 font-medium">Month</th>
            <th scope="col" className="px-3 py-2 text-right font-medium">Earned</th>
            <th scope="col" className="px-3 py-2 text-right font-medium">Expenses</th>
            <th scope="col" className="px-3 py-2 text-right font-medium">Profit</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100">
          {[...rows].reverse().map((r) => (
            <tr key={r.key}>
              <th scope="row" className="px-3 py-2 font-normal">{fmtMonthLong(r.key)}</th>
              <td className="px-3 py-2 text-right font-medium">{inr(r.income)}</td>
              <td className="px-3 py-2 text-right text-ink-600">{inr(r.expenses)}</td>
              <td className="px-3 py-2 text-right">{inr(r.income - r.expenses)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
