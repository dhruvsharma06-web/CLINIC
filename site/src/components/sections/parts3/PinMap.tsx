"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { motion } from "motion/react";

const PINS = [
  { x: 90, y: 70 },
  { x: 230, y: 130 },
  { x: 150, y: 215 },
  { x: 320, y: 220 },
];

/** Stylised abstract map. Pins drop in on scroll; static under reduced motion. */
export function PinMap() {
  const reduce = useReducedMotionSafe();
  return (
    <svg
      viewBox="0 0 400 280"
      className="h-full w-full"
      role="img"
      aria-label="Illustrated map showing home visit pins"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="400" height="280" className="fill-brand-100" />
      <g fill="none" strokeLinecap="round">
        <path d="M-10 190 C80 150 160 210 250 150 S380 110 420 120" className="stroke-brand-300" strokeWidth="14" />
        <path d="M60 -10 C90 80 140 120 130 290" className="stroke-brand-200" strokeWidth="10" />
        <path d="M300 -10 C280 70 330 140 290 290" className="stroke-brand-200" strokeWidth="10" />
        <path d="M-10 60 C100 40 200 90 420 40" className="stroke-brand-200" strokeWidth="6" />
        <path d="M-10 250 L420 235" className="stroke-brand-200" strokeWidth="6" />
      </g>
      <circle cx="200" cy="140" r="46" className="fill-brand-400/20" />
      {PINS.map((p, i) => {
        const pin = (
          <g transform={`translate(${p.x} ${p.y})`}>
            <ellipse cx="0" cy="2" rx="9" ry="3" className="fill-brand-900/20" />
            <path d="M0 0 C-14 -16 -14 -34 0 -34 C14 -34 14 -16 0 0Z" className="fill-brand-700" />
            <circle cx="0" cy="-23" r="5" className="fill-brand-50" />
          </g>
        );
        if (reduce) return <g key={i}>{pin}</g>;
        return (
          <motion.g
            key={i}
            initial={{ y: -50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.3 + i * 0.18 }}
          >
            {pin}
          </motion.g>
        );
      })}
    </svg>
  );
}
