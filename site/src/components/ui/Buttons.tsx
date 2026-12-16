import type { ReactNode } from "react";
import { extAttrs, telHref, whatsappHref } from "@/lib/links";
import { Icon } from "./Icon";

const base =
  "group/btn inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-semibold tracking-[-0.01em] transition-[transform,background-color,box-shadow,color] duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]";

/** PRIMARY CTA — navy pill. The only "accent" use on the site. */
export function WhatsAppButton({
  href = whatsappHref(),
  children = "Book on WhatsApp",
  className = "",
}: {
  href?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...extAttrs(href)}
      className={`${base} bg-accent-600 text-white shadow-[0_12px_28px_-12px_rgb(23_32_51/0.6)] hover:bg-accent-700 hover:shadow-[0_18px_36px_-14px_rgb(23_32_51/0.7)] ${className}`}
    >
      <Icon name="whatsapp" className="size-5" />
      {children}
      <span aria-hidden className="transition-transform duration-300 group-hover/btn:translate-x-0.5">→</span>
    </a>
  );
}

export function CallButton({
  children = "Call",
  className = "",
  tone = "light",
}: {
  children?: ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  const t =
    tone === "dark"
      ? "bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/20"
      : "bg-white text-ink ring-1 ring-line shadow-[var(--shadow-float)] hover:ring-brand-300";
  return (
    <a href={telHref()} className={`${base} ${t} ${className}`}>
      <Icon name="phone" className="size-5" />
      {children}
    </a>
  );
}

/** Secondary in-brand button (teal) for anything that isn't the main booking CTA. */
export function GhostLink({
  href,
  children,
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(external ? extAttrs(href) : {})}
      className={`${base} bg-brand-700 text-white hover:bg-brand-800 ${className}`}
    >
      {children}
    </a>
  );
}
