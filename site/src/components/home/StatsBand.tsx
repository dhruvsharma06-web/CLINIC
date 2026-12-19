"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { clinic } from "@/content/clinic";
import { Float } from "./parts/Float";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Tile = { value: number; decimals: number; suffix: string; label: string; visual: "ring" | "bars" | "spark" | "dots"; fill: number };

function tiles(): Tile[] {
  const { stats, homeVisits } = clinic;
  const out: Tile[] = [];
  if (stats.yearsExperience != null)
    out.push({ value: stats.yearsExperience, decimals: 0, suffix: "", label: "Years of practice", visual: "bars", fill: 1 });
  if (stats.googleRating != null)
    out.push({ value: stats.googleRating, decimals: 1, suffix: "★", label: "Google rating", visual: "ring", fill: stats.googleRating / 5 });
  if (stats.googleReviewCount != null)
    out.push({ value: stats.googleReviewCount, decimals: 0, suffix: "", label: "Patient reviews", visual: "spark", fill: 1 });
  if (homeVisits.offered && homeVisits.areas.length)
    out.push({ value: homeVisits.areas.length, decimals: 0, suffix: "", label: "Areas for home visits", visual: "dots", fill: 1 });
  return out;
}

function Visual({ t }: { t: Tile }) {
  const common = { "aria-hidden": true, className: "h-12 w-24", viewBox: "0 0 96 48", fill: "none" } as const;
  if (t.visual === "ring")
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="18" stroke="rgb(255 255 255 / 0.12)" strokeWidth="5" />
        <circle data-draw pathLength={1} cx="24" cy="24" r="18" stroke="var(--brand-300)" strokeWidth="5" strokeLinecap="round" strokeDasharray={`${t.fill} 1`} transform="rotate(-90 24 24)" />
      </svg>
    );
  if (t.visual === "bars")
    return (
      <svg {...common}>
        {[14, 22, 18, 30, 26, 38, 44].map((h, i) => (
          <rect key={i} data-bar x={4 + i * 13} y={48 - h} width="8" height={h} rx="4" fill="var(--brand-300)" opacity={0.35 + i * 0.09} style={{ transformOrigin: "center bottom", transformBox: "fill-box" }} />
        ))}
      </svg>
    );
  if (t.visual === "spark")
    return (
      <svg {...common}>
        <path data-draw pathLength={1} d="M2 40 C14 38 18 24 30 26 S48 12 60 18 S80 6 94 4" stroke="var(--brand-300)" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 1" />
        <circle cx="94" cy="4" r="3.5" fill="var(--brand-300)" />
      </svg>
    );
  return (
    <svg {...common}>
      {Array.from({ length: Math.min(t.value, 8) }).map((_, i) => (
        <circle key={i} data-dot cx={8 + i * 11} cy={24 + (i % 2 ? 8 : -8)} r="4.5" fill="var(--brand-300)" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
      ))}
    </svg>
  );
}

export function StatsBand() {
  const root = useRef<HTMLDivElement>(null);
  const list = tiles();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root.current);
        const st = { trigger: root.current, start: "top 80%", once: true };
        q("[data-count]").forEach((n) => {
          const to = Number(n.getAttribute("data-to"));
          const d = Number(n.getAttribute("data-dec"));
          const o = { v: 0 };
          n.textContent = (0).toFixed(d);
          gsap.to(o, { v: to, duration: 1.8, ease: "power3.out", scrollTrigger: st, onUpdate: () => (n.textContent = o.v.toFixed(d)), onComplete: () => (n.textContent = to.toFixed(d)) });
        });
        gsap.from(q("[data-draw]"), { strokeDashoffset: 1, duration: 1.6, ease: "power2.out", stagger: 0.15, scrollTrigger: st });
        gsap.from(q("[data-bar]"), { scaleY: 0, duration: 0.8, ease: "back.out(1.6)", stagger: 0.07, scrollTrigger: st });
        gsap.from(q("[data-dot]"), { scale: 0, duration: 0.5, ease: "back.out(2)", stagger: 0.08, scrollTrigger: st });
        gsap.from(q("[data-tile]"), { y: 28, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.1, scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  if (!list.length) return null;
  return (
    <section aria-label="Clinic at a glance" className="px-4 py-4 sm:px-6 sm:py-6">
      <div
        ref={root}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-900 to-brand-950 p-6 text-white sm:p-12"
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.06)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_30%_20%,#000,transparent_75%)]"
        />
        <Float className="absolute -right-24 -top-28 size-96 rounded-full bg-[radial-gradient(closest-side,var(--color-brand-400),transparent)] opacity-[.40]" />
        <Float className="absolute -bottom-32 left-1/4 size-80 rounded-full bg-[radial-gradient(closest-side,var(--color-brand-500),transparent)] opacity-[.30]" x={-24} y={-16} duration={9} />
        <ul className="relative grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {list.map((t) => (
            <li key={t.label} data-tile className="rounded-3xl bg-white/[0.06] p-5 ring-1 ring-white/15 backdrop-blur-sm sm:p-7">
              <Visual t={t} />
              <p className="mt-5 font-serif text-5xl leading-none tracking-tight sm:text-6xl">
                <span data-count data-to={t.value} data-dec={t.decimals}>
                  {t.value.toFixed(t.decimals)}
                </span>
                <span className="text-brand-300">{t.suffix}</span>
              </p>
              <p className="mt-3 text-base text-brand-100">{t.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
