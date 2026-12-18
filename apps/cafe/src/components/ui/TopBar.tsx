import Link from "next/link";
import { cafe } from "@/content/cafe";
import { OrderButton, CallLink } from "./Buttons";

const NAV = [
  { href: "/#menu", label: "Menu" },
  { href: "/menu/", label: "Order" },
  { href: "/#visit", label: "Visit" },
];

/** Logo · Menu · Order · Visit, with the Order button always visible. Slides down after the intro. */
export function TopBar() {
  return (
    <header className="topbar fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-full bg-bean-950/85 py-1.5 pl-2 pr-1.5 text-bean-50 shadow-[0_14px_40px_-18px_rgba(0,0,0,.7)] ring-1 ring-white/10 backdrop-blur-md">
        <Link href="/" className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-full pl-1 pr-3">
          <Mark />
          <span className="display truncate text-xl sm:text-2xl">{cafe.short}</span>
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-flex min-h-11 items-center rounded-full px-4 font-semibold text-bean-200 transition-colors hover:bg-white/10 hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-1">
          <span className="hidden lg:block">
            <CallLink className="px-4 text-bean-200 hover:text-white">{cafe.contact.phoneDisplay}</CallLink>
          </span>
          <Link href="/#menu" className="inline-flex min-h-11 items-center rounded-full px-4 font-semibold text-bean-200 md:hidden">
            Menu
          </Link>
          <span className="hidden sm:block">
            <OrderButton size="md">Order</OrderButton>
          </span>
        </div>
      </div>
    </header>
  );
}

/** Logo mark: a cup seen from above with a heart, in a circle. */
export function Mark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`shrink-0 ${className}`} aria-hidden>
      <circle cx="20" cy="20" r="20" fill="var(--bean-400)" />
      <circle cx="20" cy="20" r="13" fill="var(--bean-50)" />
      <circle cx="20" cy="20" r="9.5" fill="var(--bean-600)" />
      <path d="M20 25.5c-4-2.2-6.2-4.4-4.6-6.4 1.2-1.4 3.4-.8 4.6.8 1.2-1.6 3.4-2.2 4.6-.8 1.6 2-.6 4.2-4.6 6.4Z" fill="var(--bean-50)" />
    </svg>
  );
}
