import type { ReactNode } from "react";
import { whatsappHref, telHref, extAttrs } from "@/lib/links";

/** The ONLY place the ultramarine accent is used: ordering on WhatsApp. */
export function OrderButton({ href = whatsappHref(), children = "Order on WhatsApp", className = "", size = "lg" }: { href?: string; children?: ReactNode; className?: string; size?: "lg" | "md" }) {
  return (
    <a
      href={href}
      {...extAttrs(href)}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full bg-accent font-semibold text-white shadow-[0_14px_30px_-12px_rgba(51,70,255,.8)] transition-[transform,background-color] duration-200 hover:bg-accent-deep active:scale-[.97] ${
        size === "lg" ? "min-h-14 px-7 text-[1.05rem]" : "min-h-11 px-5 text-[0.95rem]"
      } ${className}`}
    >
      <WaIcon className="size-5" />
      {children}
    </a>
  );
}

export function GhostButton({ href, children, className = "", tone = "light" }: { href: string; children: ReactNode; className?: string; tone?: "light" | "dark" }) {
  return (
    <a
      href={href}
      {...extAttrs(href)}
      className={`inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-7 text-[1.05rem] font-semibold transition-[transform,background-color] duration-200 active:scale-[.97] ${
        tone === "dark" ? "bg-white/10 text-bean-50 ring-1 ring-white/25 hover:bg-white/20" : "bg-bean-50 text-bean-950 ring-1 ring-bean-950/15 hover:bg-white"
      } ${className}`}
    >
      {children}
    </a>
  );
}

export function CallLink({ className = "", children = "Call" }: { className?: string; children?: ReactNode }) {
  return (
    <a href={telHref()} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-semibold ${className}`}>
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
      </svg>
      {children}
    </a>
  );
}

export function WaIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z" />
    </svg>
  );
}
