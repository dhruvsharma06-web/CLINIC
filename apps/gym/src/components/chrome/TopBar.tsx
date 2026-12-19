import Link from "next/link";
import { gym } from "@/content/gym";
import { TrialButton } from "@/components/ui/Buttons";

const NAV = [
  { href: "/plans/", label: "Plans" },
  { href: "/#trainers", label: "Coaches" },
  { href: "/plans/#timetable", label: "Timetable" },
  { href: "/#results", label: "Results" },
  { href: "/#visit", label: "Visit" },
];

export function Mark({ className = "size-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="10" fill="#f04a12" />
      <path d="M10 29V11h11M10 20h8" fill="none" stroke="#150604" strokeWidth="4.2" strokeLinecap="square" />
      <circle cx="28.5" cy="26" r="4.6" fill="none" stroke="#150604" strokeWidth="3.4" />
    </svg>
  );
}

export function TopBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl bg-em-950/[.93] py-1.5 pl-2 pr-1.5 ring-1 ring-em-800/80">
        <Link href="/#top" className="flex min-h-11 items-center gap-2.5 rounded-xl pl-1 pr-3">
          <Mark />
          <span className="font-display text-2xl font-black uppercase tracking-wide">{gym.name}</span>
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-flex min-h-11 items-center rounded-xl px-4 font-semibold uppercase tracking-wider text-em-200 transition-colors hover:bg-em-900 hover:text-em-50">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <span className="hidden sm:block">
          <TrialButton size="md">Free trial</TrialButton>
        </span>
        <Link href="/plans/" className="inline-flex min-h-11 items-center rounded-xl px-4 font-semibold uppercase tracking-wider text-em-200 sm:hidden">
          Plans
        </Link>
      </div>
    </header>
  );
}
