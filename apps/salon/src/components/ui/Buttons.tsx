import type { ReactNode } from "react";
import Link from "next/link";
import { bookHref, telHref, extAttrs } from "@/lib/links";

/** The ONLY place the plum accent is used: the primary WhatsApp "Book an appointment" CTA. */
export function BookButton({ href = bookHref(), children = "Book an appointment", className = "", size = "lg" }: { href?: string; children?: ReactNode; className?: string; size?: "lg" | "md" }) {
  return (
    <a
      href={href}
      {...extAttrs(href)}
      className={`press group/b inline-flex items-center justify-center gap-2.5 rounded-full bg-plum font-semibold text-white shadow-[0_18px_36px_-18px_rgba(74,28,60,.8)] hover:bg-plum-deep ${
        size === "lg" ? "min-h-14 px-7 text-[1.0625rem]" : "min-h-11 px-5 text-base"
      } ${className}`}
    >
      <WaIcon className="size-5 shrink-0" />
      <span>{children}</span>
      <Arrow className="size-4 shrink-0 transition-transform duration-200 group-hover/b:translate-x-0.5" />
    </a>
  );
}

/** Secondary action: ink outline pill. */
export function GhostLink({ href, children, className = "", external = false }: { href: string; children: ReactNode; className?: string; external?: boolean }) {
  const cls = `press inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-7 font-semibold text-blush-950 ring-1 ring-blush-950/25 hover:bg-blush-950 hover:text-blush-50 ${className}`;
  if (href.startsWith("/")) return <Link href={href} className={cls}>{children}</Link>;
  return (
    <a href={href} {...(external ? extAttrs(href) : {})} className={cls}>
      {children}
    </a>
  );
}

export function CallLink({ className = "", children = "Call" }: { className?: string; children?: ReactNode }) {
  return (
    <a href={telHref()} className={`press inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-semibold ${className}`}>
      <PhoneIcon className="size-5" />
      {children}
    </a>
  );
}

export function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function WaIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z" />
    </svg>
  );
}

/** "Sample prices" / "Sample review" tags: every invented value on the demo says so. */
export function SampleTag({ children = "Sample data", className = "", dark = false }: { children?: ReactNode; className?: string; dark?: boolean }) {
  const tone = dark ? "bg-blush-900 text-blush-100 ring-blush-700" : "bg-blush-100 text-blush-950 ring-blush-400";
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ring-1 ${tone} ${className}`}>{children}</span>;
}
