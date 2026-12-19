"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { business } from "@/content/business";
import { db, useData } from "@/lib/store";
import { todayIST } from "@/lib/format";
import { ui } from "@/lib/ui";
import { useReducedMotion } from "@/lib/hooks";
import { Icon, type IconName } from "@/components/ui/Icon";

const NAV: { href: string; label: string; icon: IconName; match: string[] }[] = [
  { href: "/", label: "Dashboard", icon: "home", match: ["/"] },
  { href: "/clients/", label: "Clients", icon: "users", match: ["/clients", "/client"] },
  { href: "/pipeline/", label: "Pipeline", icon: "board", match: ["/pipeline"] },
  { href: "/payments/", label: "Payments", icon: "wallet", match: ["/payments", "/receipt"] },
  { href: "/renewals/", label: "Renewals", icon: "calendar", match: ["/renewals"] },
];

const norm = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);
const isActive = (path: string, match: string[]) => match.includes(norm(path));

export function Mark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className="shrink-0">
      <rect width="32" height="32" rx="9" fill="var(--ink-950)" />
      <rect x="8" y="16" width="4" height="8" rx="1.5" fill="var(--ink-500)" />
      <rect x="14" y="12" width="4" height="12" rx="1.5" fill="var(--ink-300)" />
      <rect x="20" y="8" width="4" height="16" rx="1.5" fill="var(--mint-400)" />
    </svg>
  );
}

/** "New" popover: client / payment / expense, with single-key shortcuts on desktop. */
function NewMenu({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        wrap.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const items = [
    { label: "New client", key: "C", icon: "users" as const, run: () => ui.openClient() },
    { label: "Record payment", key: "P", icon: "rupee" as const, run: () => ui.openPayment() },
    { label: "Add expense", key: "E", icon: "receipt" as const, run: () => ui.openExpense() },
  ];
  return (
    <div ref={wrap} className="relative">
      <button
        type="button"
        className={compact ? "btn btn-dark btn-icon" : "btn btn-dark w-full justify-between"}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={compact ? "New" : undefined}
        onClick={() => setOpen((o) => !o)}
      >
        {compact ? <Icon name="plus" /> : (<><span className="flex items-center gap-2"><Icon name="plus" size={18} />New</span><Icon name="chevronDown" size={16} className="text-ink-400" /></>)}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
            transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
            style={{ transformOrigin: compact ? "top right" : "top left" }}
            className={`absolute z-50 mt-2 w-60 rounded-2xl border border-ink-200 bg-white p-1.5 shadow-[var(--shadow-pop)] ${compact ? "right-0" : "left-0"}`}
          >
            {items.map((it, i) => (
              <button
                key={it.label}
                type="button"
                role="menuitem"
                autoFocus={i === 0}
                className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-[15px] font-medium text-ink-900 hover:bg-ink-100 focus-visible:bg-ink-100"
                onClick={() => {
                  setOpen(false);
                  it.run();
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                    e.preventDefault();
                    const btns = [...(e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role=menuitem]") ?? [])];
                    const n = btns.length;
                    btns[(i + (e.key === "ArrowDown" ? 1 : n - 1)) % n]?.focus();
                  }
                }}
              >
                <Icon name={it.icon} size={18} className="text-ink-500" />
                <span className="flex-1">{it.label}</span>
                <kbd className="hidden rounded-md bg-ink-100 px-1.5 py-0.5 font-sans text-xs text-ink-600 lg:inline">{it.key}</kbd>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Single-key shortcuts (desktop habit): C new client, P payment, E expense, / search. Ignored while typing. */
function useShortcuts() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
      const t = e.target as HTMLElement;
      if (t.closest("input,textarea,select,[contenteditable=true]") || document.querySelector("[role=dialog],[role=alertdialog]")) return;
      const k = e.key.toLowerCase();
      if (k === "c") ui.openClient();
      else if (k === "p") ui.openPayment();
      else if (k === "e") ui.openExpense();
      else if (k === "/") {
        const s = document.querySelector<HTMLInputElement>("[data-search]");
        if (s) {
          e.preventDefault();
          s.focus();
        }
        return;
      } else return;
      e.preventDefault();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
}

/** Loads sample data on first run when the URL has ?sample=1 (for demos and screenshots). */
function useSampleParam() {
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("sample") !== "1") return;
    const d = db.get();
    if (!d.clients.length && !d.payments.length) db.loadSample(todayIST());
    url.searchParams.delete("sample");
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
  }, []);
}

function SampleBanner() {
  const data = useData();
  const n = data?.clients.filter((c) => c.sample).length ?? 0;
  if (!n) return null;
  return (
    <div className="no-print mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl bg-warn-bg px-4 py-3 text-[15px] text-warn">
      <Icon name="sparkle" size={18} />
      <p className="min-w-0 flex-1 basis-[220px]">
        <strong className="font-semibold">Sample data</strong> is loaded ({n} made-up clients).<span className="max-sm:hidden"> Anything you add yourself stays when you clear it.</span>
      </p>
      <button
        type="button"
        className="btn btn-sm border border-warn/30 bg-white text-warn hover:bg-white/70"
        onClick={() => {
          db.clearSample();
          ui.toast("Sample data cleared");
        }}
      >
        Clear sample data
      </button>
    </div>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const path = usePathname() ?? "/";
  useShortcuts();
  useSampleParam();
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="no-print fixed inset-y-0 left-0 z-40 hidden w-[248px] flex-col border-r border-ink-200/70 bg-ink-50 px-4 py-5 lg:flex">
        <Link href="/" className="flex items-center gap-3 rounded-xl px-2 py-1">
          <Mark />
          <span className="min-w-0">
            <span className="block text-[17px] font-semibold leading-tight tracking-tight">{business.appName}</span>
            <span className="block truncate text-[13px] text-ink-500">{business.brand}</span>
          </span>
        </Link>
        <div className="mt-6">
          <NewMenu />
        </div>
        <nav aria-label="Main" className="mt-6 flex flex-col gap-0.5">
          {[...NAV, { href: "/settings/", label: "Settings", icon: "settings" as const, match: ["/settings"] }].map((n) => {
            const on = isActive(path, n.match);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={on ? "page" : undefined}
                className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-[15px] font-medium transition-colors duration-150 ${
                  on ? "bg-white text-ink-950 shadow-[0_1px_2px_rgba(19,19,22,.06)] ring-1 ring-ink-200/80" : "text-ink-600 hover:bg-ink-100 hover:text-ink-950"
                }`}
              >
                <Icon name={n.icon} size={19} className={on ? "text-ink-950" : "text-ink-500"} />
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto rounded-2xl bg-ink-100 p-4 text-sm text-ink-600">
          <p className="flex items-center gap-2 font-medium text-ink-800">
            <Icon name="lock" size={16} />
            Private to this device
          </p>
          <p className="mt-1 leading-snug">Nothing is uploaded. Back up from Settings now and then.</p>
          <p className="mt-3 hidden text-[13px] text-ink-500 xl:block">
            Shortcuts: <kbd className="font-sans">C</kbd> client · <kbd className="font-sans">P</kbd> payment · <kbd className="font-sans">/</kbd> search
          </p>
        </div>
      </aside>

      {/* Phone top bar */}
      <header className="no-print sticky top-0 z-40 flex h-14 items-center justify-between gap-3 bg-ink-50 px-4 lg:hidden">
        <Link href="/" className="flex min-h-11 items-center gap-2.5">
          <Mark size={28} />
          <span className="text-[17px] font-semibold tracking-tight">{business.appName}</span>
        </Link>
        <div className="flex items-center gap-1">
          <Link href="/settings/" aria-label="Settings" className="btn btn-quiet btn-icon" aria-current={isActive(path, ["/settings"]) ? "page" : undefined}>
            <Icon name="settings" />
          </Link>
          <NewMenu compact />
        </div>
      </header>

      <main id="main" className="lg:pl-[248px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 pb-[calc(96px+env(safe-area-inset-bottom))] pt-3 sm:px-6 lg:px-10 lg:pb-14 lg:pt-10">
          <SampleBanner />
          {children}
        </div>
      </main>

      {/* Phone tab bar */}
      <nav
        aria-label="Main"
        className="no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-ink-200 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        {NAV.map((n) => {
          const on = isActive(path, n.match);
          return (
            <Link
              key={n.href}
              href={n.href}
              aria-current={on ? "page" : undefined}
              className={`flex min-h-[60px] flex-col items-center justify-center gap-1 text-xs font-medium ${on ? "text-ink-950" : "text-ink-500"}`}
            >
              <span className={`grid h-7 w-12 place-items-center rounded-full transition-colors duration-150 ${on ? "bg-ink-100" : ""}`}>
                <Icon name={n.icon} size={20} />
              </span>
              {n.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
