"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { clinic } from "@/content/clinic";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { T } from "@/components/ui/Ph";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const BRING = ["Reports, X-rays or prescriptions", "Comfortable clothes you can move in", "A list of your questions"];
const STEPS = [
  { icon: "whatsapp", title: "Send a message", line: "Pick a day and time above." },
  { icon: "calendar", title: "We confirm your slot", line: "A reply on WhatsApp with the details." },
  { icon: "stethoscope", title: "First assessment", line: "We check how you move and plan next steps." },
] as const;

export function Prepare() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const bring = clinic.faq.find((f) => /bring/i.test(f.q));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".vp-line",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".vp-steps", start: "top 75%", end: "bottom 60%", scrub: true } },
        );
        gsap.from(".vp-step", {
          opacity: 0,
          y: 24,
          duration: 0.7,
          stagger: 0.18,
          ease: "power3.out",
          scrollTrigger: { trigger: ".vp-steps", start: "top 80%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <Section id="prepare" eyebrow="Before your visit" title={<>Come <em className="accent-word">prepared</em></>} lead={bring ? <T v={bring.a} /> : undefined}>
        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal>
            <Card tone="glass" className="h-full">
              <h3 className="text-3xl text-ink">What to bring</h3>
              <ul className="mt-5 space-y-2">
                {BRING.map((b) => (
                  <li key={b}>
                    <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl bg-white/70 px-4 text-base text-ink ring-1 ring-line has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-brand-600">
                      <input type="checkbox" checked={!!done[b]} onChange={() => setDone((d) => ({ ...d, [b]: !d[b] }))} className="size-5 accent-[var(--brand-700)]" />
                      <span className={done[b] ? "text-ink-mute line-through" : ""}>{b}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <Card tone="glass" className="h-full">
              <h3 className="text-3xl text-ink">Your first visit</h3>
              <ol className="vp-steps relative mt-6 space-y-7 pl-14">
                <span aria-hidden className="absolute bottom-3 left-[1.4rem] top-3 w-px bg-brand-200" />
                <span aria-hidden className="vp-line absolute bottom-3 left-[1.4rem] top-3 w-px origin-top bg-brand-700" />
                {STEPS.map((s, i) => (
                  <li key={s.title} className="vp-step relative">
                    <span className="absolute -left-14 top-0 grid size-11 place-items-center rounded-full bg-white text-brand-700 ring-1 ring-line shadow-[var(--shadow-float)]">
                      <Icon name={s.icon} className="size-5" />
                    </span>
                    <p className="eyebrow">Step {i + 1}</p>
                    <p className="text-xl font-semibold text-ink">{s.title}</p>
                    <p className="text-base text-ink-soft">
                      {s.line}
                      {i === 2 && clinic.fees.show && <> <T v={clinic.fees.note} />.</>}
                    </p>
                  </li>
                ))}
              </ol>
            </Card>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}
