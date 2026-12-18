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

const W = 300, H = 140, PX = 12, PT = 12, PB = 12;
const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

function Chart({ id, series }: { id: string; series: readonly number[] }) {
  const min = Math.min(...series), max = Math.max(...series);
  const span = max - min || 1;
  const pts = series.map((v, i) => [PX + (i / (series.length - 1)) * (W - PX * 2), PT + (1 - (v - min) / span) * (H - PT - PB)] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${pts[pts.length - 1][0]} ${H} L${pts[0][0]} ${H} Z`;
  const last = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${W} ${H + 18}`} className="h-auto w-full" role="img" aria-label={`Line chart from ${fmt(series[0])} to ${fmt(series[series.length - 1])} over ${series.length} check-ins`}>
      <defs>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--e-400)" stopOpacity=".35" />
          <stop offset="1" stopColor="var(--e-400)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 0.5, 1].map((t) => (
        <line key={t} x1={PX} x2={W - PX} y1={PT + t * (H - PT - PB)} y2={PT + t * (H - PT - PB)} stroke="var(--e-800)" strokeDasharray="3 5" />
      ))}
      <path d={area} fill={`url(#g-${id})`} />
      <path className="res-line" d={line} pathLength={1} fill="none" stroke="var(--e-300)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset="0" />
      <circle cx={pts[0][0]} cy={pts[0][1]} r="4.5" fill="var(--e-950)" stroke="var(--e-300)" strokeWidth="2" />
      <circle cx={last[0]} cy={last[1]} r="6" fill="var(--e-400)" stroke="var(--e-50)" strokeWidth="2" />
      <text x={PX} y={H + 14} fill="var(--e-300)" fontSize="11">Start</text>
      <text x={W - PX} y={H + 14} fill="var(--e-300)" fontSize="11" textAnchor="end">Latest check-in</text>
    </svg>
  );
}

export function Results() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<SVGPathElement>(".res-line").forEach((p) =>
          gsap.fromTo(p, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut", scrollTrigger: { trigger: p, start: "top 85%", once: true } }),
        );
      });
    },
    { scope: root },
  );
  return (
    <Section id="results" title={<>Progress, <span className="outline-text">charted</span></>} lead="Real member results appear here with their written consent." aside={<SampleTag>Sample member data</SampleTag>}>
      <div ref={root} className="grid gap-4 lg:grid-cols-3">
        {gym.transformations.map((t, i) => {
          const a = t.series[0], b = t.series[t.series.length - 1];
          const d = b - a;
          return (
            <Reveal key={t.id} delay={i * 0.08}>
              <article className="card flex h-full flex-col gap-5 p-6">
                <header className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-3xl">{t.metric}</h3>
                    <p className="mt-1 text-em-200">{t.label}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-em-600 px-3 py-1.5 font-bold text-white">{d > 0 ? "+" : "−"}{fmt(Math.abs(Math.round(d * 10) / 10))}</span>
                </header>
                <div className="flex items-baseline gap-3 font-display font-black leading-none">
                  <span className="text-5xl text-em-300">{fmt(a)}</span>
                  <span className="text-3xl text-em-400" aria-label="to">to</span>
                  <span className="text-6xl text-em-50">{fmt(b)}</span>
                </div>
                <Chart id={t.id} series={t.series} />
                <div><SampleTag>Sample member data</SampleTag></div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
