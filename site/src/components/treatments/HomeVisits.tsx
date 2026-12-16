"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { clinic } from "@/content/clinic";
import { homeVisitHref } from "@/lib/links";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { WhatsAppButton } from "@/components/ui/Buttons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SPOTS = [
  { x: 90, y: 90 },
  { x: 230, y: 135 },
  { x: 150, y: 215 },
  { x: 320, y: 215 },
  { x: 305, y: 70 },
];

export function HomeVisits() {
  const root = useRef<HTMLDivElement>(null);
  const hv = clinic.homeVisits;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
        tl.from(".map-route", { strokeDashoffset: 1, duration: 1.4, ease: "power2.inOut" })
          .from(".map-pin", { y: -70, opacity: 0, duration: 0.7, ease: "bounce.out", stagger: 0.16 }, 0.3)
          .from(".map-halo", { scale: 0, opacity: 0, transformOrigin: "50% 50%", duration: 0.9, ease: "power2.out", stagger: 0.16 }, 0.7);
        gsap.to(".map-halo", { scale: 1.5, opacity: 0, transformOrigin: "50% 50%", duration: 2.2, repeat: -1, ease: "sine.out", stagger: 0.3, delay: 2 });
      });
    },
    { scope: root },
  );

  if (!hv.offered) return null;
  const pins = SPOTS.slice(0, hv.areas.length);

  return (
    <Section
      id="home-visits"
      eyebrow="Home visits"
      title={
        <>
          We come to <em className="accent-word">you</em>
        </>
      }
      lead="Ideal after surgery or when travel is hard."
    >
      <div ref={root} className="glass grid overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-card)] md:grid-cols-2">
        <div className="relative min-h-72 md:min-h-[26rem]">
          <svg viewBox="0 0 400 280" className="absolute inset-0 h-full w-full" role="img" aria-label="Illustrated map showing home visit pins" preserveAspectRatio="xMidYMid slice">
            <rect width="400" height="280" className="fill-brand-100" />
            <g fill="none" strokeLinecap="round">
              <path d="M-10 190 C80 150 160 210 250 150 S380 110 420 120" className="stroke-brand-300" strokeWidth="14" />
              <path d="M60 -10 C90 80 140 120 130 290" className="stroke-brand-200" strokeWidth="10" />
              <path d="M300 -10 C280 70 330 140 290 290" className="stroke-brand-200" strokeWidth="10" />
              <path d="M-10 60 C100 40 200 90 420 40" className="stroke-brand-200" strokeWidth="6" />
              <path d="M-10 250 L420 235" className="stroke-brand-200" strokeWidth="6" />
              <path className="map-route stroke-brand-700" pathLength={1} strokeDasharray="0.02 0.03" strokeWidth="2.5" d="M90 90 L230 135 L150 215 L320 215" />
            </g>
            {pins.map((p, i) => (
              <g key={i} transform={`translate(${p.x} ${p.y})`}>
                <circle className="map-halo fill-brand-500/25" cx="0" cy="0" r="22" />
                <g className="map-pin">
                  <ellipse cx="0" cy="2" rx="9" ry="3" className="fill-brand-900/20" />
                  <path d="M0 0 C-14 -16 -14 -34 0 -34 C14 -34 14 -16 0 0Z" className="fill-brand-700" />
                  <circle cx="0" cy="-23" r="5" className="fill-brand-50" />
                </g>
              </g>
            ))}
          </svg>
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-10">
          <p className="eyebrow mb-4">Areas we cover</p>
          <ul className="flex flex-wrap gap-2">
            {hv.areas.map((a) => (
              <li key={a} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-100 px-4 text-[0.95rem] font-medium text-brand-800 ring-1 ring-brand-200">
                <Icon name="map" className="size-4" />
                {a}
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-center gap-2 text-lg text-ink">
            <Icon name="clock" className="size-5 text-brand-700" />
            {hv.days}
          </p>
          <div className="mt-8">
            <WhatsAppButton href={homeVisitHref()}>Book a home visit</WhatsAppButton>
          </div>
        </div>
      </div>
    </Section>
  );
}
