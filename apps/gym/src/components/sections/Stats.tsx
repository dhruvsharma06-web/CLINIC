"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { gym } from "@/content/gym";
import { Section } from "@/components/ui/Section";
import { SampleTag } from "@/components/ui/Buttons";
import { Reveal } from "@demos/ui/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const perDay = Object.values(gym.timetable).map((d) => d.length);
const maxDay = Math.max(...perDay);

function Visual({ i, value }: { i: number; value: number }) {
  if (i === 0)
    return (
      <div className="h-3 w-full overflow-hidden rounded-full bg-em-900" aria-hidden>
        <div className="stat-bar h-full w-full origin-left rounded-full bg-gradient-to-r from-em-600 to-em-300" />
      </div>
    );
  if (i === 1)
    return (
      <div className="flex flex-wrap gap-1.5" aria-hidden>
        {Array.from({ length: value }, (_, k) => (
          <span key={k} className="size-3 rounded-full bg-em-400" />
        ))}
      </div>
    );
  if (i === 2)
    return (
      <div className="flex h-10 items-end gap-1.5" aria-hidden>
        {perDay.map((n, k) => (
          <span key={k} className="stat-col w-full origin-bottom rounded-sm bg-em-400" style={{ height: `${(n / maxDay) * 100}%` }} />
        ))}
      </div>
    );
  const r = 22;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 56 56" className="size-14 -rotate-90" aria-hidden>
      <circle cx="28" cy="28" r={r} fill="none" stroke="var(--e-900)" strokeWidth="7" />
      <circle className="stat-ring" cx="28" cy="28" r={r} fill="none" stroke="var(--e-400)" strokeWidth="7" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(value / 24, 1))} data-c={c} data-off={c * (1 - Math.min(value / 24, 1))} />
    </svg>
  );
}

export function Stats() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count);
          const o = { v: 0 };
          el.textContent = "0";
          gsap.to(o, {
            v: end,
            duration: 1.6,
            ease: "power3.out",
            onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString("en-IN")),
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
        const st = { start: "top 88%", once: true } as const;
        gsap.from(".stat-bar", { scaleX: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: root.current, ...st } });
        gsap.from(".stat-col", { scaleY: 0, duration: 0.9, stagger: 0.06, ease: "power3.out", scrollTrigger: { trigger: root.current, ...st } });
        gsap.from(".stat-ring", { strokeDashoffset: (_i, t: SVGElement) => Number(t.dataset.c), duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: root.current, ...st } });
      });
    },
    { scope: root },
  );
  return (
    <Section id="stats" title={<>The floor <span className="outline-text">in numbers</span></>} aside={<SampleTag />}>
      <div ref={root} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {gym.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="card flex h-full flex-col justify-between gap-8 p-6">
              <div>
                <p className="whitespace-nowrap font-display text-7xl font-black leading-none text-em-50 sm:text-8xl lg:text-[4.5rem]">
                  <span data-count={s.value}>{s.value.toLocaleString("en-IN")}</span>
                  <span className="text-3xl text-em-300">{s.suffix}</span>
                </p>
                <p className="mt-3 text-lg text-em-200">{s.label}</p>
              </div>
              <Visual i={i} value={s.value} />
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
