"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { salon, type Stylist } from "@/content/salon";
import { booking } from "@/lib/booking";
import { Section } from "@/components/ui/Section";
import { Arrow } from "@/components/ui/Buttons";
import { Reveal } from "@demos/ui/Reveal";

const fine = () => typeof window !== "undefined" && matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;

function Card({ s, i }: { s: Stylist; i: number }) {
  const [open, setOpen] = useState(false);
  const tilt = useRef<HTMLDivElement>(null);

  // Soft 3D: the arch tilts toward the pointer (fine pointers, motion OK only).
  const move = (e: React.PointerEvent) => {
    const el = tilt.current;
    if (!el || !fine()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) translateZ(0)`;
  };
  const leave = () => {
    if (tilt.current) tilt.current.style.transform = "";
  };
  const pick = () => booking.stylist(s.id);

  return (
    <Reveal delay={i * 0.08} className="h-full">
      <article data-open={open} className="st group flex h-full flex-col" onPointerMove={move} onPointerLeave={leave}>
        <div ref={tilt} className="transition-transform duration-500 ease-[cubic-bezier(.23,1,.32,1)] [transform-style:preserve-3d]">
          <div className="arch arch-34 relative aspect-[3/4] bg-blush-200 shadow-[0_40px_70px_-45px_rgba(67,42,37,.75)]">
            <img src={s.img} alt={s.alt} width={540} height={720} loading="lazy" decoding="async" className="lift absolute inset-0 size-full object-cover" />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-blush-950/55 to-transparent" />
            <p className="absolute bottom-4 left-5 font-display text-[4.5rem] leading-none text-white/95">
              {s.years}
              <span className="ml-1.5 align-top font-sans text-base font-medium">yrs</span>
            </p>
            <div id={`st-${s.id}`} className="st-panel glass absolute inset-x-3 bottom-3 rounded-2xl p-4">
              <p className="text-sm font-medium text-blush-800">Known for</p>
              <p className="mt-0.5 font-display text-[1.45rem] leading-tight">{s.known}</p>
              <Link href="/services/#book" onClick={pick} className="press mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-blush-950 px-5 font-semibold text-blush-50 hover:bg-blush-900">
                Book with {s.name.split(" ")[0]} <Arrow className="size-4" />
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-5 flex items-start justify-between gap-3">
          <div>
            <h3 className="text-[2.1rem]">{s.name}</h3>
            <p className="mt-1 text-blush-800">{s.role}</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={`st-${s.id}`}
            aria-label={`${open ? "Hide" : "Show"} more about ${s.name}`}
            className="press grid size-12 shrink-0 place-items-center rounded-full bg-white text-blush-950 ring-1 ring-blush-950/15 hover:ring-blush-950/40"
          >
            <svg viewBox="0 0 16 16" className={`size-4 transition-transform duration-300 ${open ? "rotate-45" : ""}`} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M8 3v10M3 8h10" />
            </svg>
          </button>
        </div>
      </article>
    </Reveal>
  );
}

export function Stylists() {
  return (
    <Section id="stylists" lines={["The hands", <em key="e">behind the chair</em>]} lead="Four specialists, one standard. Pick someone or leave it to us.">
      <div className="rail -mx-4 scroll-px-4 overflow-x-auto px-4 pb-4 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0">
        <ul className="flex snap-x snap-mandatory gap-5 lg:grid lg:grid-cols-4 lg:gap-6">
          {salon.stylists.map((s, i) => (
            <li key={s.id} className="w-[80%] max-w-[340px] shrink-0 snap-start sm:w-[44%] lg:w-auto lg:max-w-none">
              <Card s={s} i={i} />
            </li>
          ))}
        </ul>
      </div>
      <style>{`
        .st-panel { transition: opacity .35s var(--ease-out), transform .45s var(--ease-out); }
        .js .st:not([data-open="true"]) .st-panel { opacity: 0; transform: translateY(16px); visibility: hidden; }
        .st[data-open="true"] .st-panel { visibility: visible; }
        @media (hover: hover) and (pointer: fine) {
          .st:hover .st-panel { opacity: 1; transform: none; visibility: visible; }
        }
      `}</style>
    </Section>
  );
}
