"use client";

import { useEffect, useState } from "react";
import { clinic, isPlaceholder } from "@/content/clinic";
import { telHref } from "@/lib/links";
import { T } from "@/components/ui/Ph";
import { Icon } from "@/components/ui/Icon";
import { CallButton, WhatsAppButton } from "@/components/ui/Buttons";

const NAV = [
  { href: "#treatments", label: "Treatments" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit" },
];

export function TopBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const monogram = isPlaceholder(clinic.name) ? "C" : clinic.name.trim().charAt(0).toUpperCase();

  return (
    <header
      className={`drop-in fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled ? "glass shadow-[0_8px_24px_-12px_rgb(10_38_38/0.25)]" : "border border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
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
                  className="inline-flex min-h-11 items-center rounded-full px-4 text-base font-medium text-brand-900 transition-colors hover:bg-brand-100"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {/* Desktop: equals */}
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
        </div>
      </div>
    </header>
  );
}
