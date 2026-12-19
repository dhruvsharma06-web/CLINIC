import type { ReactNode } from "react";
import { trialHref, telHref, extAttrs } from "@/lib/links";

/** The ONLY place the ice accent is used: "Book a free trial on WhatsApp". */
export function TrialButton({ id, href = trialHref(), children = "Book a free trial", className = "", size = "lg" }: { id?: string; href?: string; children?: ReactNode; className?: string; size?: "lg" | "md" }) {
  return (
    <a
      id={id}
      href={href}
      {...extAttrs(href)}
      className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-ice font-bold text-[#06151c] shadow-[0_0_0_0_rgba(126,224,255,.5),0_16px_40px_-14px_rgba(126,224,255,.75)] transition-[transform,background-color] duration-200 hover:bg-ice-deep active:scale-[.97] ${
        size === "lg" ? "min-h-14 px-7 text-[1.05rem]" : "min-h-11 px-5 text-[0.95rem]"
      } ${className}`}
    >
      <WaIcon className="size-5" />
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

/** Small "Sample data" tag: every number on this demo is invented and must say so. */
export function SampleTag({ children = "Sample data" }: { children?: ReactNode }) {
  return <span className="inline-flex items-center rounded-full bg-em-900 px-3 py-1 text-sm font-semibold text-em-200 ring-1 ring-em-700">{children}</span>;
}
