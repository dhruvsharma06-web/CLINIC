import type { ReactNode } from "react";
import { extAttrs, telHref, whatsappHref } from "@/lib/links";
import { Icon } from "./Icon";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold transition-[transform,background-color,box-shadow] duration-200 active:scale-[0.97]";

/** PRIMARY CTA — the ONLY place the accent colour is used. */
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
      className={`${base} bg-accent-600 text-white shadow-[0_10px_24px_-10px_rgb(194_65_12/0.7)] hover:bg-accent-700 ${className}`}
    >
      <Icon name="whatsapp" className="size-5" />
      {children}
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
      ? "bg-brand-900 text-brand-50 hover:bg-brand-800"
      : "bg-surface text-brand-900 ring-1 ring-brand-200 hover:bg-brand-100";
  return (
    <a href={telHref()} className={`${base} ${t} ${className}`}>
      <Icon name="phone" className="size-5" />
      {children}
    </a>
  );
}

/** Secondary in-brand button for anything that isn't the main booking CTA. */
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
      className={`${base} bg-brand-900 text-brand-50 hover:bg-brand-800 ${className}`}
    >
      {children}
    </a>
  );
}
