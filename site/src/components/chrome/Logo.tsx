import Link from "next/link";
import { clinic } from "@/content/clinic";

/** Brand mark: a joint-and-limb glyph echoing the 3D mannequin. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="12" fill="var(--brand-700)" />
      <path d="M13 28 20 18l7 10" fill="none" stroke="#e3efeb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="20" cy="12" r="3.2" fill="#e3efeb" />
      <circle cx="20" cy="18.5" r="2.4" fill="#5fd3c9" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex min-h-11 min-w-0 items-center gap-2.5" aria-label={`${clinic.name}, home`}>
      <LogoMark className="size-9 shrink-0" />
      <span className="min-w-0 truncate text-[1.05rem] max-[399px]:sr-only font-semibold tracking-tight text-ink">{clinic.shortName}</span>
    </Link>
  );
}
