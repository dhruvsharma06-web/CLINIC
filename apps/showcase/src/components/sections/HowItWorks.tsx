"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@demos/ui/Reveal";
import { Ico } from "./parts/Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ICON = ["phone", "eye", "hammer", "rocket", "wrench"];

export function HowItWorks() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        const nodes = gsap.utils.toArray<HTMLElement>("[data-node]", el);
        el.dataset.anim = "1";
        const st = ScrollTrigger.create({
          trigger: el.querySelector("[data-track]"),
          start: "top 75%",
          end: "bottom 60%",
          scrub: 0.6,
          onUpdate: (self) => {
            el.style.setProperty("--p", String(self.progress));
            nodes.forEach((n, i) => n.classList.toggle("lit", self.progress >= i / (nodes.length - 1) - 0.02));
          },
        });
        return () => {
          st.kill();
          delete el.dataset.anim;
          el.style.removeProperty("--p");
          nodes.forEach((n) => n.classList.remove("lit"));
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <Section id="how" className="relative isolate" title="How it works" lead="You pay nothing until you have seen your site.">
      <style>{`
        .how-line{transform-origin:top;transform:scaleY(var(--p,1))}
        @media(min-width:1024px){.how-line{transform-origin:left;transform:scaleX(var(--p,1))}}
        [data-anim] [data-node]:not(.lit){background:#fff;color:var(--color-v-700)}
        [data-node]{transition:background-color .3s,color .3s}
        .day-key{animation:dayPulse 2.4s ease-in-out infinite}
        @keyframes dayPulse{50%{box-shadow:0 0 0 10px rgba(255,255,255,.12)}}
        @media(prefers-reduced-motion:reduce){.day-key{animation:none}}
      `}</style>
      <div aria-hidden className="pointer-events-none absolute left-8 top-1/3 -z-10 h-72 w-2/3 rounded-full bg-v-400/30 blur-3xl" />
      <div ref={root}>
        <ol data-track className="relative grid gap-6 lg:grid-cols-5 lg:gap-4">
          <span aria-hidden className="absolute left-7 top-7 bottom-7 w-1 rounded-full bg-v-200 lg:inset-x-[10%] lg:bottom-auto lg:top-7 lg:h-1 lg:w-auto lg:left-[10%]" />
          <span aria-hidden className="how-line absolute left-7 top-7 bottom-7 w-1 rounded-full bg-v-700 lg:bottom-auto lg:left-[10%] lg:right-[10%] lg:h-1 lg:w-auto" />
          {site.steps.map((s, i) => (
            <li key={s.id} className="relative flex gap-4 lg:flex-col lg:items-center lg:gap-5 lg:text-center">
              <span data-node className="lit relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-v-700 text-white ring-4 ring-v-50">
                <Ico name={ICON[i]} />
              </span>
              <div className="glass w-full flex-1 rounded-[2rem] p-5">
                <p className="font-display text-4xl font-extrabold text-v-700">{i + 1}</p>
                <h3 className="text-xl">{s.name}</h3>
                <p className="mt-1 text-base text-v-800">{s.line}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <Reveal className="mt-16">
        <h3 className="text-3xl sm:text-4xl">Your 7 days</h3>
        <ol className="mt-6 grid gap-3 lg:grid-cols-5">
          {site.timeline.map((t) => {
            const key = "key" in t && t.key;
            return (
              <li key={t.day} className={`rounded-[2rem] p-5 ${key ? "day-key glass-dark bg-linear-to-b! from-v-950/75 to-v-900/65 text-white lg:-my-3 lg:py-8" : "glass text-v-950"}`}>
                <p className="font-display text-2xl font-extrabold">{t.day}</p>
                {key && <p className="mt-1 inline-block rounded-full bg-v-700 px-3 py-0.5 text-sm font-semibold">See it, then 50%</p>}
                <p className={`mt-2 text-base ${key ? "text-v-200" : "text-v-800"}`}>{t.what}</p>
              </li>
            );
          })}
        </ol>
        <div className="mt-6 flex flex-col gap-4 glass rounded-[2rem] p-6 sm:flex-row sm:items-center sm:gap-6">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-v-700 text-white"><Ico name="rocket" /></span>
          <div>
            <h3 className="text-2xl">{site.promo.title}</h3>
            <p className="mt-1 text-base text-v-800">{site.promo.line}</p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
