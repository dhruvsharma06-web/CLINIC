"use client";

import type { Treatment } from "@/content/clinic";

type Area = Treatment["area"];

type Spot = { id: string; area: Area; label: string; name: string; x: number; y: number };

/** Positions are % of the 200×400 figure box. */
const SPOTS: Spot[] = [
  { id: "neck", area: "neck", label: "Neck", name: "Neck", x: 50, y: 15.5 },
  { id: "shoulder-l", area: "shoulder", label: "Shoulder", name: "Right shoulder", x: 29, y: 22 },
  { id: "shoulder-r", area: "shoulder", label: "Shoulder", name: "Left shoulder", x: 71, y: 22 },
  { id: "back", area: "back", label: "Back", name: "Back", x: 50, y: 35 },
  { id: "knee-l", area: "knee", label: "Knee", name: "Right knee", x: 41, y: 69 },
  { id: "knee-r", area: "knee", label: "Knee", name: "Left knee", x: 59, y: 69 },
];

/** Friendly front-view figure with tappable hotspots (real buttons, 44px hit area). */
export function BodyMap({ value, onSelect }: { value: Area; onSelect: (a: Area) => void }) {
  return (
    <div className="relative mx-auto aspect-[1/2] w-32 shrink-0 sm:w-36 lg:w-40">
      <svg viewBox="0 0 200 400" className="size-full" aria-hidden>
        <defs>
          <linearGradient id="bm-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--brand-100)" />
            <stop offset="1" stopColor="var(--brand-200)" />
          </linearGradient>
        </defs>
        <g fill="url(#bm-fill)" stroke="var(--brand-500)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
          <circle cx="100" cy="36" r="24" />
          <path d="M90 58h20v18H90z" />
          {/* torso + shoulders */}
          <path d="M62 82c10-6 22-8 38-8s28 2 38 8c10 4 14 12 14 24v66c0 6-4 10-9 10-4 0-7-3-7-8V120h-4v62c0 16-2 28-3 40H73c-1-12-3-24-3-40v-62h-4v60c0 5-3 8-7 8-5 0-9-4-9-10v-66c0-12 4-20 10-24z" />
          {/* legs */}
          <path d="M73 222h54l-4 80-2 78c0 6-4 10-9 10s-9-4-9-9l-1-70h-4l-1 70c0 5-4 9-9 9s-9-4-9-10l-2-78z" />
        </g>
        <path d="M100 224v78" stroke="var(--brand-400)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="92" cy="33" r="2.5" fill="var(--brand-600)" />
        <circle cx="108" cy="33" r="2.5" fill="var(--brand-600)" />
        <path d="M92 45q8 6 16 0" fill="none" stroke="var(--brand-600)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>

      {SPOTS.map((s) => {
        const active = value === s.area;
        const left = s.x < 50;
        return (
          <button
            key={s.id}
            type="button"
            aria-pressed={active}
            aria-label={`${s.name} (body map)`}
            onClick={() => onSelect(s.area)}
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
            className="group absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
          >
            <span
              aria-hidden
              className={`absolute size-7 rounded-full bg-brand-400/50 motion-safe:animate-ping ${active ? "opacity-0" : ""}`}
            />
            <span
              aria-hidden
              className={`relative size-5 rounded-full border-2 border-white shadow-md transition-colors ${
                active ? "bg-brand-700 ring-4 ring-brand-300" : "bg-brand-500 group-hover:bg-brand-700"
              }`}
            />
            <span
              aria-hidden
              className={`pointer-events-none absolute top-1/2 z-10 -translate-y-1/2 whitespace-nowrap rounded-full bg-brand-900 px-2.5 py-1 text-sm font-semibold text-brand-50 shadow-lg ${
                left ? "right-full mr-1" : "left-full ml-1"
              } ${active ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"}`}
            >
              {s.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
