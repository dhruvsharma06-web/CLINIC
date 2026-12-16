"use client";

import { useEffect, useRef, useState } from "react";
import { clinic, isPlaceholder } from "@/content/clinic";
import { telHref } from "@/lib/links";
import { T } from "@/components/ui/Ph";
import { Icon } from "@/components/ui/Icon";
import { CallButton, WhatsAppButton } from "@/components/ui/Buttons";

const NAV = [
  { href: "#treatments", label: "Treatments" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#visit", label: "Visit" },
];

export function TopBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape or when the viewport grows to desktop.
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

  const monogram = isPlaceholder(clinic.name) ? "C" : clinic.name.trim().charAt(0).toUpperCase();
  const solid = scrolled || open;

  return (
    <header
      className={`drop-in fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
        solid ? "glass shadow-[0_8px_24px_-12px_rgb(10_38_38/0.25)]" : "border border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:gap-3 sm:px-6">
        <a href="#top" className="flex min-h-11 min-w-0 items-center gap-2.5 font-semibold text-brand-950">
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-700 text-lg font-bold text-white"
          >
            {monogram}
          </span>
          <span className="min-w-0 max-w-[9rem] truncate text-base sm:max-w-none sm:text-lg">
            <T v={clinic.name} />
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="inline-flex min-h-11 items-center rounded-full px-3 text-base font-medium text-brand-900 transition-colors hover:bg-brand-100 lg:px-4"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Desktop: booking and phone as equals */}
          <CallButton className="max-md:hidden">Call</CallButton>
          <WhatsAppButton className="max-md:hidden" />
          {/* Mobile: compact */}
          <a
            href={telHref()}
            aria-label="Call the clinic"
            className="inline-flex size-11 items-center justify-center rounded-full bg-surface text-brand-900 ring-1 ring-brand-200 hover:bg-brand-100 md:hidden"
          >
            <Icon name="phone" className="size-5" />
          </a>
          <WhatsAppButton className="min-h-11 px-4! md:hidden">Book</WhatsAppButton>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="inline-flex size-11 items-center justify-center rounded-full bg-brand-900 text-brand-50 hover:bg-brand-800 md:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="size-5" />
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-brand-100 px-4 pb-4 pt-2 md:hidden"
      >
        <ul className="grid grid-cols-2 gap-2">
          {NAV.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center rounded-2xl bg-surface px-4 text-base font-semibold text-brand-900 ring-1 ring-brand-100 hover:bg-brand-100"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
