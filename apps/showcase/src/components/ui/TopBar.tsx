import { site } from "@/content/site";
import { WhatsAppButton } from "./Buttons";

const NAV = [
  { href: "#work", label: "Work", wide: true },
  { href: "#demos", label: "Demos" },
  { href: "#styles", label: "Styles" },
  { href: "#packages", label: "Packages" },
  { href: "#about", label: "About", wide: true },
  { href: "#requirements", label: "Start" },
];

export function TopBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full glass-dark bg-linear-to-b! from-v-950/75 to-v-900/65 py-1.5 pl-2 pr-1.5 text-white">
        <a href="#top" className="flex min-h-11 items-center gap-2.5 rounded-full pl-1 pr-3 font-display text-lg font-extrabold tracking-tight">
          <svg viewBox="0 0 40 40" className="size-9" aria-hidden>
            <rect width="40" height="40" rx="12" fill="#2a1d63" />
            <path d="M11 12h7.5a8 8 0 0 1 0 16H11z" fill="none" stroke="#b9a9ff" strokeWidth="3.4" />
            <circle cx="29" cy="27" r="3.4" fill="#ffb703" />
          </svg>
          {site.owner}
        </a>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-1">
            {NAV.map((n) => (
              <li key={n.href} className={n.wide ? "hidden lg:block" : undefined}>
                <a href={n.href} className="inline-flex min-h-11 items-center rounded-full px-3 font-semibold text-v-200 transition-colors hover:bg-white/10 hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <span className="hidden sm:block">
          <WhatsAppButton size="md">Free preview</WhatsAppButton>
        </span>
        <a href="#demos" className="inline-flex min-h-11 items-center rounded-full px-4 font-semibold text-v-200 sm:hidden">
          Demos
        </a>
      </div>
    </header>
  );
}
