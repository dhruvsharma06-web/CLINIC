"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { clinic } from "@/content/clinic";
import { T } from "@/components/ui/Ph";
import { Icon } from "@/components/ui/Icon";

gsap.registerPlugin(useGSAP);

const JOINTS: { ring: number; a: number }[] = [
  { ring: 0, a: 20 },
  { ring: 0, a: 200 },
  { ring: 1, a: 110 },
  { ring: 1, a: 290 },
  { ring: 2, a: 50 },
  { ring: 2, a: 230 },
];
const RADII = [120, 190, 260];

export function TreatHero() {
  const root = useRef<HTMLElement>(null);
  const count = clinic.treatments.length;
  const areas = clinic.homeVisits.offered ? clinic.homeVisits.areas.length : 0;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<SVGGElement>(".orbit-ring").forEach((el, i) => {
          gsap.to(el, {
            rotation: i % 2 ? -360 : 360,
            svgOrigin: "300 300",
            duration: 70 + i * 35,
            ease: "none",
            repeat: -1,
          });
        });
        gsap.fromTo(".orbit-svg", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1.6, ease: "power3.out" });
        gsap.from(".hero-rise", { y: 26, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.1 });
        gsap.from(".stat-chip", { y: 20, opacity: 0, scale: 0.94, duration: 0.7, ease: "back.out(1.6)", stagger: 0.12, delay: 0.45 });
        gsap.utils.toArray<HTMLElement>(".count-up").forEach((el) => {
          const end = Number(el.dataset.to);
          const o = { v: 0 };
          gsap.to(o, {
            v: end,
            duration: 1.4,
            delay: 0.6,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = String(Math.round(o.v));
            },
            onComplete: () => {
              el.textContent = String(end);
            },
          });
        });
      });
    },
    { scope: root },
  );

  const chip = "stat-chip glass inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-[0.95rem] font-medium text-ink shadow-[var(--shadow-float)]";

  return (
    <section ref={root} aria-labelledby="treat-title" className="relative overflow-hidden pt-28 pb-12 sm:pt-36 sm:pb-20">
      <svg
        aria-hidden
        viewBox="0 0 600 600"
        className="orbit-svg pointer-events-none absolute top-1/2 left-1/2 -z-0 w-[44rem] max-w-none -translate-x-1/2 -translate-y-1/2 sm:w-[52rem] lg:left-[72%] lg:w-[58rem]"
      >
        <circle cx="300" cy="300" r="64" className="fill-brand-400/15" />
        {RADII.map((r, i) => (
          <g key={r} className="orbit-ring">
            <circle cx="300" cy="300" r={r} fill="none" className="stroke-brand-500/25" strokeWidth="1.2" strokeDasharray={i === 1 ? "3 9" : undefined} />
            {JOINTS.filter((j) => j.ring === i).map((j) => {
              const rad = (j.a * Math.PI) / 180;
              const x = 300 + r * Math.cos(rad);
              const y = 300 + r * Math.sin(rad);
              return (
                <g key={j.a}>
                  <circle cx={x} cy={y} r="13" className="fill-brand-500/15" />
                  <circle cx={x} cy={y} r="5.5" className="fill-brand-700" />
                </g>
              );
            })}
          </g>
        ))}
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6">
        <p className="eyebrow hero-rise mb-4">Treatments</p>
        <h1 id="treat-title" className="hero-rise max-w-4xl text-[3.4rem] text-ink sm:text-7xl lg:text-8xl">
          What we <em className="accent-word">treat.</em>
        </h1>
        <p className="hero-rise mt-6 max-w-xl text-lg text-ink-soft sm:text-xl">
          Eight common problems, one clear plan for each, in clinic or at home.
        </p>
        <ul className="mt-9 flex flex-wrap gap-3">
          <li className={chip}>
            <Icon name="stethoscope" className="size-5 text-brand-700" />
            <span>
              <b className="count-up font-serif text-xl font-medium" data-to={count}>{count}</b> conditions
            </span>
          </li>
          {areas > 0 && (
            <li className={chip}>
              <Icon name="home" className="size-5 text-brand-700" />
              <span>
                Home visits in <b className="count-up font-serif text-xl font-medium" data-to={areas}>{areas}</b> areas
              </span>
            </li>
          )}
          {clinic.fees.show && (
            <li className={chip}>
              <Icon name="calendar" className="size-5 text-brand-700" />
              <span>
                First assessment from <b className="font-serif text-xl font-medium"><T v={clinic.fees.consultationFrom} /></b>
              </span>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
