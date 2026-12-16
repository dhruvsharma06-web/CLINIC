"use client";

import type { MouseEvent } from "react";
import gsap from "gsap";
import { clinic } from "@/content/clinic";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { CallButton } from "@/components/ui/Buttons";
import { OpenNow } from "@/components/home/OpenNow";

/** Native <details> with a smooth height animation (intercepts the summary click). */
function toggle(e: MouseEvent<HTMLElement>) {
  const details = e.currentTarget.parentElement as HTMLDetailsElement;
  const body = details.querySelector<HTMLElement>(".faq-body");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!body || still) return; // native toggle
  e.preventDefault();
  gsap.killTweensOf(body);
  if (details.open) {
    gsap.to(body, { height: 0, opacity: 0, duration: 0.35, ease: "power2.inOut", onComplete: () => { details.open = false; gsap.set(body, { clearProps: "height,opacity" }); } });
  } else {
    details.open = true;
    gsap.fromTo(body, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: 0.45, ease: "power2.out", onComplete: () => { gsap.set(body, { clearProps: "height,opacity" }); } });
  }
}

export function Faq() {
  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title={
        <>
          Good <em className="accent-word">questions</em>
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-3">
          {clinic.faq.map((f) => (
            <details key={f.q} className="faq glass group rounded-2xl shadow-[var(--shadow-card)]">
              <summary
                onClick={toggle}
                className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-serif text-xl text-ink marker:hidden [&::-webkit-details-marker]:hidden sm:px-6 sm:text-2xl"
              >
                {f.q}
                <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700 transition-transform duration-300 group-open:rotate-45">
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </summary>
              <div className="faq-body overflow-hidden">
                <p className="px-5 pb-5 text-base text-ink-soft sm:px-6">{f.a}</p>
              </div>
            </details>
          ))}
        </div>
        <aside className="glass h-fit rounded-[var(--radius-card)] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:sticky lg:top-28">
          <span className="grid size-14 place-items-center rounded-2xl bg-brand-100 text-brand-700">
            <Icon name="phone" className="size-7" />
          </span>
          <h3 className="mt-5 text-3xl text-ink">Still unsure?</h3>
          <p className="mt-2 text-base text-ink-soft">Ask us directly. We reply in plain words.</p>
          <p className="mt-4 text-base font-medium text-ink">
            <OpenNow />
          </p>
          <CallButton className="mt-6 w-full">Call us</CallButton>
        </aside>
      </div>
    </Section>
  );
}
