"use client";
import { useEffect, useRef } from "react";
import { restaurant } from "@/content/restaurant";
import { ReserveButton } from "@/components/ui/Buttons";

export function Mark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="10" fill="#2e0f18" />
      <path d="M20 7c3.6 4.2 6.5 7.6 6.5 12.2a6.5 6.5 0 0 1-13 0c0-2.4 1-4.4 2.6-6.4.4 2 1.4 3.2 2.6 3.6C18 13 18.6 10 20 7Z" fill="#dc9ea8" />
      <path d="M11 31h18" stroke="#ebc6cc" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M14 35h12" stroke="#8c3346" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

/** Transparent over the hero, a solid claret bar once the page scrolls. */
export function TopBar() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = () => el.toggleAttribute("data-solid", window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header ref={ref} className="topbar fade-in fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6" style={{ "--i": 0 } as React.CSSProperties}>
      <div className="topbar-in mx-auto flex max-w-[90rem] items-center justify-between gap-3 rounded-2xl py-1.5 pl-2 pr-1.5">
        <a href="#top" className="flex min-h-11 items-center gap-2.5 rounded-xl pl-1 pr-3">
          <Mark />
          <span className="font-display text-[1.65rem] font-medium leading-none tracking-tight">{restaurant.name}</span>
        </a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-1">
            {restaurant.nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="inline-flex min-h-11 items-center rounded-xl px-4 text-[0.95rem] font-medium text-wine-100 transition-colors hover:bg-wine-50/10 hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <span className="hidden sm:block">
          <ReserveButton size="md" />
        </span>
        <a href="#menu" className="inline-flex min-h-11 items-center rounded-xl px-4 font-semibold text-wine-100 sm:hidden">
          Menu
        </a>
      </div>
      <style>{`
        .topbar-in { transition: background-color .4s var(--ease-out), box-shadow .4s var(--ease-out), backdrop-filter .4s; }
        .topbar[data-solid] .topbar-in { background: rgba(23,6,12,.82); box-shadow: 0 0 0 1px rgba(235,198,204,.1), 0 20px 40px -24px rgba(0,0,0,.8); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
      `}</style>
    </header>
  );
}
