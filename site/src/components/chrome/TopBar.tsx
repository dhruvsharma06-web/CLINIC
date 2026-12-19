"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ROUTES, isActive } from "@/lib/routes";
import { telHref } from "@/lib/links";
import { Icon } from "@/components/ui/Icon";
import { WhatsAppButton } from "@/components/ui/Buttons";
import { Logo } from "./Logo";

export function TopBar() {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape or growing to desktop (links close it on tap).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <header
      className={`drop-in fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? "bg-[var(--page)] shadow-[0_1px_0_var(--line)]" : ""
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 transition-[padding] duration-300 sm:px-6 ${
          scrolled ? "md:py-2.5" : "md:py-4"
        }`}
      >
        <div className={`rounded-full px-2 py-0.5 transition-colors duration-300 ${scrolled || open ? "glass shadow-[var(--shadow-float)]" : ""}`}>
          <Logo />
        </div>

        {/* Desktop tabs: floating pill */}
        <nav aria-label="Pages" className="hidden md:block">
          <ul className="glass flex items-center gap-1 rounded-full p-1.5 shadow-[var(--shadow-float)]">
            {ROUTES.map((r) => {
              const on = isActive(pathname, r.href);
              return (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    aria-current={on ? "page" : undefined}
                    className={`relative inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[0.95rem] font-medium transition-[background-color,color,box-shadow] duration-300 ${
                      on ? "bg-white text-ink shadow-[0_2px_10px_-4px_rgb(23_32_51/0.25)]" : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    {on && <span aria-hidden className="size-1.5 rounded-full bg-brand-700" />}
                    {r.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href={telHref()}
            aria-label="Call the clinic"
            className="glass inline-flex size-11 items-center justify-center rounded-full text-ink shadow-[var(--shadow-float)] transition-transform hover:-translate-y-0.5"
          >
            <Icon name="phone" className="size-5" />
          </a>
          <WhatsAppButton className="max-md:hidden">Book on WhatsApp</WhatsAppButton>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="glass inline-flex size-11 items-center justify-center rounded-full text-ink shadow-[var(--shadow-float)] md:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="size-5" />
          </button>
        </div>
      </div>

      <nav id="mobile-menu" aria-label="Pages (mobile)" hidden={!open} className="px-4 md:hidden">
        <ul className="glass swap-in grid gap-1.5 rounded-3xl p-2 shadow-[var(--shadow-lift)]">
          {ROUTES.map((r) => {
            const on = isActive(pathname, r.href);
            return (
              <li key={r.href}>
                <Link
                  href={r.href}
                  aria-current={on ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-12 items-center justify-between rounded-2xl px-4 text-base font-semibold ${
                    on ? "bg-white text-ink" : "text-ink-soft hover:bg-white/70"
                  }`}
                >
                  {r.label}
                  {on && <span aria-hidden className="size-2 rounded-full bg-brand-700" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
