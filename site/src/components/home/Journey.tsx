"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { WhatsAppButton } from "@/components/ui/Buttons";
import { Phone, STEPS, Snippet } from "./parts/chat";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const TOTAL = 3.6;

function Title({ t }: { t: [string, string, string] }) {
  return (
    <>
      {t[0]}
      <em className="accent-word">{t[1]}</em>
      {t[2]}
    </>
  );
}

/**
 * "How booking works". Server HTML = stacked steps (always readable). On lg+ without
 * reduced motion, JS flips `data-pinned` and a pinned, scrubbed panel takes over.
 */
export function Journey() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        el.setAttribute("data-pinned", "true");
        const q = gsap.utils.selector(el);
        const panel = q("[data-panel]")[0];
        const texts = q("[data-text]");
        const pills = q("[data-pill]");
        const msgs = q("[data-step]");
        const bar = q("[data-bar]")[0];

        gsap.set(texts.slice(1), { autoAlpha: 0, y: 24 });
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            trigger: panel,
            start: "top 88px",
            end: "+=300%",
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(3, Math.floor(self.progress * TOTAL + 0.3));
              pills.forEach((p, i) => p.setAttribute("data-active", String(i <= idx)));
              pills.forEach((p, i) => (i === idx ? p.setAttribute("aria-current", "step") : p.removeAttribute("aria-current")));
            },
          },
        });
        tl.set({}, {}, TOTAL);
        tl.fromTo(bar, { scaleX: 0.02 }, { scaleX: 1, ease: "none", duration: TOTAL }, 0);
        for (let i = 1; i < 4; i++) {
          const at = i - 0.5;
          tl.to(texts[i - 1], { autoAlpha: 0, y: -24, duration: 0.3 }, at);
          tl.to(texts[i], { autoAlpha: 1, y: 0, duration: 0.3 }, at + 0.25);
          const ms = msgs.filter((m) => m.getAttribute("data-step") === String(i));
          tl.from(ms, { height: 0, autoAlpha: 0, y: 14, duration: 0.4, stagger: 0.25 }, at + 0.2);
        }
        pills[0]?.setAttribute("data-active", "true");
        pills[0]?.setAttribute("aria-current", "step");
        return () => {
          el.removeAttribute("data-pinned");
          pills.forEach((p) => {
            p.removeAttribute("data-active");
            p.removeAttribute("aria-current");
          });
          gsap.set(texts, { clearProps: "all" });
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <Section
      id="how"
      eyebrow="Booking"
      title={
        <>
          How booking <em className="accent-word">works.</em>
        </>
      }
      lead="Four simple steps, all on your phone."
      className="py-12! sm:py-16!"
    >
      <div ref={root} className="group/j">
        {/* Stacked: default, mobile and reduced motion */}
        <ol className="grid gap-5 group-data-[pinned=true]/j:hidden sm:grid-cols-2">
          {STEPS.map((s) => (
            <li key={s.eyebrow}>
              <Card className="h-full">
                <p className="eyebrow">{s.eyebrow}</p>
                <h3 className="mt-2 text-3xl text-ink sm:text-4xl">
                  <Title t={s.title} />
                </h3>
                <p className="mt-3 text-ink-soft">{s.line}</p>
                <Snippet step={s} />
              </Card>
            </li>
          ))}
        </ol>

        {/* Pinned scrubbed panel (lg+, motion allowed) */}
        <div
          data-panel
          className="relative hidden min-h-[30rem] items-center gap-10 overflow-hidden rounded-[2.5rem] bg-white/60 p-10 ring-1 ring-line group-data-[pinned=true]/j:grid lg:grid-cols-2 xl:p-14"
        >
          <div className="flex h-full flex-col justify-between gap-10">
            <div className="grid">
              {STEPS.map((s) => (
                <div key={s.eyebrow} data-text className="[grid-area:1/1]">
                  <p className="eyebrow">{s.eyebrow}</p>
                  <h3 className="mt-3 text-5xl text-ink xl:text-6xl">
                    <Title t={s.title} />
                  </h3>
                  <p className="mt-4 max-w-md text-xl text-ink-soft">{s.line}</p>
                </div>
              ))}
            </div>
            <div>
              <div className="mb-4 h-px w-full bg-line" aria-hidden>
                <div data-bar className="h-px origin-left bg-brand-700" style={{ transform: "scaleX(0.02)" }} />
              </div>
              <ol className="flex flex-wrap gap-2" aria-label="Booking steps">
                {STEPS.map((s) => (
                  <li
                    key={s.eyebrow}
                    data-pill
                    data-active="false"
                    className="rounded-full bg-white px-4 py-2 text-[0.95rem] font-semibold text-ink-mute ring-1 ring-line transition-colors duration-300 data-[active=true]:bg-brand-700 data-[active=true]:text-white"
                  >
                    {s.eyebrow.replace("Step ", "")} · {s.pill}
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="relative grid place-items-center">
            <div aria-hidden className="absolute size-80 rounded-full bg-[radial-gradient(closest-side,var(--color-brand-300),transparent)] opacity-[.40]" />
            <Phone />
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <WhatsAppButton>Start on WhatsApp</WhatsAppButton>
        </div>
      </div>
    </Section>
  );
}
