"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { clinic } from "@/content/clinic";
import { conditionHref, extAttrs } from "@/lib/links";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SPAN: Record<number, string> = { 0: "lg:col-span-2", 5: "lg:col-span-2", 6: "lg:col-span-2", 7: "lg:col-span-2" };

export function ConditionsGrid() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Staggered scroll reveal (hidden only here, in JS).
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".cond-card");
        gsap.set(cards, { opacity: 0, y: 40 });
        ScrollTrigger.batch(cards, {
          start: "top 90%",
          once: true,
          onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.09, overwrite: true }),
        });
        return () => gsap.set(cards, { clearProps: "opacity,transform" });
      });

      // 3D tilt: fine pointers + motion allowed only.
      mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
        const cleanups: (() => void)[] = [];
        gsap.utils.toArray<HTMLElement>(".tilt").forEach((el) => {
          const inner = el.querySelector<HTMLElement>(".tilt-in");
          const glare = el.querySelector<HTMLElement>(".tilt-glare");
          if (!inner) return;
          const rx = gsap.quickTo(inner, "rotationX", { duration: 0.5, ease: "power3.out" });
          const ry = gsap.quickTo(inner, "rotationY", { duration: 0.5, ease: "power3.out" });
          const move = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return;
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            ry((px - 0.5) * 14);
            rx(-(py - 0.5) * 14);
            if (glare) {
              glare.style.opacity = "1";
              glare.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgb(255 255 255 / 0.65), transparent 55%)`;
            }
          };
          const leave = () => {
            gsap.to(inner, { rotationX: 0, rotationY: 0, duration: 0.9, ease: "elastic.out(1, 0.5)", overwrite: "auto" });
            if (glare) glare.style.opacity = "0";
          };
          gsap.set(inner, { transformPerspective: 900 });
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
            gsap.set(inner, { clearProps: "transform" });
          });
        });
        return () => cleanups.forEach((c) => c());
      });
    },
    { scope: root },
  );

  return (
    <Section
      id="conditions"
      eyebrow="Conditions"
      title={
        <>
          Find your <em className="accent-word">problem</em>
        </>
      }
      lead="Tap Book to message us about the one that sounds like you."
    >
      <div ref={root} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {clinic.treatments.map((t, i) => {
          const href = conditionHref(t.title);
          return (
            <div key={t.id} className={`cond-card tilt ${SPAN[i] ?? ""}`}>
              <div className="tilt-in glass group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] p-6 shadow-[var(--shadow-card)] will-change-transform sm:p-7">
                <div aria-hidden className="tilt-glare pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300" />
                <span className="grid size-16 place-items-center rounded-2xl bg-brand-100 text-brand-700 ring-1 ring-brand-200 transition-colors duration-300 group-hover:bg-brand-700 group-hover:text-white">
                  <Icon name={t.icon} className="size-8" />
                </span>
                <h3 className="mt-6 text-3xl text-ink">{t.title}</h3>
                <p className="mt-2 text-base text-ink-soft">{t.line}</p>
                <a
                  href={href}
                  {...extAttrs(href)}
                  className="mt-auto inline-flex min-h-11 items-center gap-1 pt-5 font-semibold text-brand-700 hover:text-brand-900"
                >
                  Book <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  <span className="sr-only"> for {t.title}</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
