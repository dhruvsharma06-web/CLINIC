"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { clinic } from "@/content/clinic";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { T } from "@/components/ui/Ph";
import { CountUp } from "./CountUp";

gsap.registerPlugin(useGSAP);

const R = 44;
const C = 2 * Math.PI * R;
const RING_MAX_YEARS = 40; // visual scale only

/** Two small bento tiles: years of experience (ring) and "Since year". Never invents numbers. */
export function StatTiles() {
  const { yearsExperience, sinceYear } = clinic.stats;
  const ring = useRef<SVGCircleElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const offset = yearsExperience == null ? C : C * (1 - Math.min(yearsExperience / RING_MAX_YEARS, 1));

  useGSAP(
    () => {
      if (yearsExperience == null || !ring.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(ring.current, { strokeDashoffset: C, duration: 1.6, ease: "power2.out" });
      });
    },
    { scope: root, dependencies: [yearsExperience] },
  );

  return (
    <div ref={root} className="grid grid-cols-2 gap-4 sm:gap-5">
      <Card tone="white" className="flex flex-col items-center justify-center gap-3 !p-5 text-center sm:!p-6">
        <div className="relative size-28 sm:size-32">
          <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden>
            <circle cx="50" cy="50" r={R} fill="none" strokeWidth="8" className="stroke-brand-100" />
            <circle
              ref={ring}
              cx="50"
              cy="50"
              r={R}
              fill="none"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={yearsExperience == null ? "4 9" : C}
              strokeDashoffset={yearsExperience == null ? 0 : offset}
              className={yearsExperience == null ? "stroke-brand-300" : "stroke-brand-500"}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center font-serif text-4xl font-semibold text-brand-800 sm:text-5xl">
            {yearsExperience == null ? <T v="[ADD]" className="!text-sm" /> : <CountUp value={yearsExperience} />}
          </div>
        </div>
        <p className="text-base font-semibold text-ink-soft">Years of experience</p>
      </Card>

      <Card tone="deep" className="relative flex flex-col justify-between gap-3 overflow-hidden !p-5 sm:!p-6">
        <div aria-hidden className="absolute -right-8 -top-8 size-32 rounded-full bg-brand-700/60" />
        <div aria-hidden className="absolute -bottom-10 -right-2 size-24 rounded-full bg-brand-600/40" />
        <Icon name="calendar" className="relative size-8 text-brand-200" />
        <div className="relative">
          <p className="text-base font-semibold text-brand-200">Since</p>
          <p className="font-serif text-4xl font-semibold sm:text-5xl">
            {sinceYear == null ? <T v="[ADD YEAR]" className="!text-sm" /> : <T v={sinceYear} />}
          </p>
        </div>
      </Card>
    </div>
  );
}
