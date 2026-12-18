import type { ReactNode } from "react";
import { whatsappHref, extAttrs } from "@/lib/links";

/** The only place the marigold accent is used: WhatsApp CTAs. */
export function WhatsAppButton({ href = whatsappHref(), children = "Get a free preview", className = "", size = "lg" }: { href?: string; children?: ReactNode; className?: string; size?: "lg" | "md" }) {
  return (
    <a
      href={href}
      {...extAttrs(href)}
      className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-accent font-semibold text-v-950 shadow-[0_14px_34px_-14px_rgba(241,156,0,.9)] transition-[transform,background-color] duration-200 hover:bg-accent-deep active:scale-[.97] ${
        size === "lg" ? "min-h-14 px-7 text-[1.05rem]" : "min-h-11 px-5 text-[0.95rem]"
      } ${className}`}
    >
      <WaIcon className="size-5" />
      {children}
    </a>
  );
}

export function SecondaryButton({ href, children, className = "", tone = "light" }: { href: string; children: ReactNode; className?: string; tone?: "light" | "dark" }) {
  return (
    <a
      href={href}
      {...extAttrs(href)}
      className={`inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-7 text-[1.05rem] font-semibold transition-[transform,background-color] duration-200 active:scale-[.97] ${
        tone === "dark" ? "bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/20" : "bg-v-950 text-white hover:bg-v-800"
      } ${className}`}
    >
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
