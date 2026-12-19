"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { salon } from "@/content/salon";
import { BookButton } from "@/components/ui/Buttons";

const NAV = [
  { href: "/services/", label: "Services" },
  { href: "/services/#book", label: "Book" },
  { href: "/#stylists", label: "Stylists" },
  { href: "/#lookbook", label: "Lookbook" },
  { href: "/#bridal", label: "Bridal" },
  { href: "/#visit", label: "Visit" },
];

export function Wordmark({ className = "" }: { className?: string }) {
  const [a, b] = salon.name.split(" & ");
  return (
    <span className={`font-display tracking-[-0.02em] ${className}`}>
      {a} <em className="font-normal">&amp;</em> {b}
    </span>
  );
}

export function TopBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const close = () => setOpen(false);
    window.addEventListener("keydown", esc);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("keydown", esc);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`transition-[background-color,box-shadow] duration-300 ${scrolled || open ? "bar-solid" : ""}`}>
        <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
          <Link href="/" className="flex min-h-11 items-center text-[1.6rem] leading-none text-blush-950" aria-label={`${salon.name}, back to top`}>
            <Wordmark />
          </Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-1">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="inline-flex min-h-11 items-center rounded-full px-4 font-medium text-blush-900 transition-colors hover:bg-blush-950/5 hover:text-blush-950">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <BookButton size="md">Book</BookButton>
            </span>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mnav"
              className="press inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-medium text-blush-950 ring-1 ring-blush-950/20 lg:hidden"
            >
              <span>{open ? "Close" : "Menu"}</span>
              <svg viewBox="0 0 16 16" className="size-4" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                {open ? <path d="M4 4l8 8M12 4l-8 8" /> : <path d="M2.5 5.5h11M2.5 10.5h11" />}
              </svg>
            </button>
          </div>
        </div>
        <nav id="mnav" aria-label="Mobile" hidden={!open} className="px-4 pb-5 sm:px-8 lg:hidden">
          <ul className="grid grid-cols-2 gap-2">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)} className="flex min-h-14 items-center rounded-2xl bg-white/70 px-5 font-display text-2xl text-blush-950">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
