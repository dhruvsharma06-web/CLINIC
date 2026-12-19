"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import type { Stage } from "@/content/business";
import { stageName } from "@/content/business";
import { Icon, type IconName } from "./Icon";

/** Labelled form control with hint and error wiring (aria-describedby / aria-invalid set by caller via ids). */
export function Field({
  id, label, hint, error, children, className = "", optional,
}: { id: string; label: string; hint?: string; error?: string; children: ReactNode; className?: string; optional?: boolean }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
        {optional && <span className="ml-1.5 font-normal text-ink-500">optional</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-err`} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-danger">
          <Icon name="alert" size={15} />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-ink-500">{hint}</p>
      ) : null}
    </div>
  );
}
export const describedBy = (id: string, error?: string, hint?: string) =>
  error ? `${id}-err` : hint ? `${id}-hint` : undefined;

export function PageHeader({ title, sub, children }: { title: string; sub?: ReactNode; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-3 lg:mb-8">
      <div className="min-w-0">
        <h1 className="text-[28px] font-semibold leading-tight text-ink-950 lg:text-[32px]">{title}</h1>
        {sub && <p className="mt-1 text-[15px] text-ink-600">{sub}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}

/** Pipeline stage dot: an ordinal ink ramp that turns mint once the site is live. */
const DOT: Record<Stage, string> = {
  lead: "bg-ink-300",
  call: "bg-ink-400",
  preview: "bg-ink-600",
  building: "bg-ink-900",
  live: "bg-mint-500",
  maintenance: "bg-mint-700",
  lost: "border border-ink-400 bg-transparent",
};
export function StageDot({ stage, className = "" }: { stage: Stage; className?: string }) {
  return <span aria-hidden className={`inline-block size-2 shrink-0 rounded-full ${DOT[stage]} ${className}`} />;
}
export function StagePill({ stage }: { stage: Stage }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-ink-100 px-2.5 py-1 text-[13px] font-medium text-ink-700">
      <StageDot stage={stage} />
      {stageName(stage)}
    </span>
  );
}

export function Tag({ children, tone = "ink" }: { children: ReactNode; tone?: "ink" | "mint" | "warn" | "danger" }) {
  const t = {
    ink: "bg-ink-100 text-ink-700",
    mint: "bg-mint-50 text-mint-800",
    warn: "bg-warn-bg text-warn",
    danger: "bg-danger-bg text-danger",
  }[tone];
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[13px] font-medium ${t}`}>{children}</span>;
}

export function Empty({
  icon, title, body, children,
}: { icon: IconName; title: string; body?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center px-6 py-12 text-center">
      <span className="grid size-12 place-items-center rounded-2xl bg-ink-100 text-ink-600">
        <Icon name={icon} size={22} />
      </span>
      <h3 className="mt-4 text-[17px] font-semibold">{title}</h3>
      {body && <p className="mt-1 max-w-[36ch] text-[15px] text-ink-600">{body}</p>}
      {children && <div className="mt-5 flex flex-wrap justify-center gap-2">{children}</div>}
    </div>
  );
}

/** Card section title row with an optional "see all" link. */
export function CardHead({ title, sub, href, linkLabel = "See all", children }: { title: string; sub?: string; href?: string; linkLabel?: string; children?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <h2 className="text-[17px] font-semibold text-ink-950">{title}</h2>
        {sub && <p className="mt-0.5 text-sm text-ink-600">{sub}</p>}
      </div>
      {children}
      {href && (
        <Link href={href} className="-mr-2 -mt-1.5 inline-flex min-h-11 shrink-0 items-center gap-1 rounded-lg px-2 text-sm font-medium text-ink-600 hover:text-ink-950">
          {linkLabel}
          <Icon name="chevronRight" size={16} />
        </Link>
      )}
    </div>
  );
}

/**
 * Number that counts up once when it first appears (and eases between later values).
 * Renders the final value in HTML, so it is correct without JS and under reduced motion.
 */
export function CountUp({ value, format, className = "" }: { value: number; format: (n: number) => string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef<number | null>(null);
  const fmt = useRef(format);
  useLayoutEffect(() => {
    fmt.current = format;
  });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const from = shown.current ?? 0;
    shown.current = value;
    if (from === value || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = fmt.current(value);
      return;
    }
    const dur = from === 0 ? 900 : 450;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 4);
      el.textContent = fmt.current(from + (value - from) * e);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    el.textContent = fmt.current(from);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.textContent = fmt.current(value);
    };
  }, [value]);
  return (
    // Text is written by the effect; React only sets the initial HTML (so it never fights the animation).
    <span ref={ref} className={`tnum ${className}`} dangerouslySetInnerHTML={{ __html: escapeHtml(format(value)) }} />
  );
}

const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`skeleton ${className}`} aria-hidden />;
}

export function LoadingPage() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <Skeleton className="mb-8 h-9 w-48" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-28" />)}
      </div>
    </div>
  );
}
