"use client";

import { useRef, useState, type UIEvent } from "react";
import { gym } from "@/content/gym";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@demos/ui/Reveal";

const controlClass = "min-h-11 min-w-11 rounded-full px-4 text-sm font-bold text-em-50 ring-1 ring-inset ring-em-700 aria-[disabled=false]:hover:bg-em-900 aria-disabled:opacity-45";

function snapOffset(list: HTMLUListElement, card: HTMLLIElement) {
  return Math.min(card.offsetLeft, list.scrollWidth - list.clientWidth);
}

export function Trainers() {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const count = gym.trainers.length;

  function updatePosition(event: UIEvent<HTMLUListElement>) {
    const rail = event.currentTarget;
    if (rail.scrollWidth <= rail.clientWidth) return;

    let nearest = 0;
    let distance = Infinity;
    Array.from(rail.children).forEach((card, index) => {
      const gap = Math.abs(rail.scrollLeft - snapOffset(rail, card as HTMLLIElement));
      if (gap < distance) {
        nearest = index;
        distance = gap;
      }
    });
    setActive(nearest);
  }

  function goTo(index: number) {
    const rail = list.current;
    if (!rail || index < 0 || index >= count) return;

    const card = rail.children[index] as HTMLLIElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollTo({ left: snapOffset(rail, card), behavior: reduceMotion ? "instant" : "smooth" });
  }

  return (
    <Section id="trainers" title={<>Your <span className="outline-text">coaches</span></>}>
      <div className="mb-4 flex items-center justify-between gap-3 lg:hidden" role="group" aria-label="Coach navigation">
        <button type="button" className={controlClass} aria-label="Previous coach" aria-controls="coach-cards" aria-disabled={active === 0} onClick={() => goTo(active - 1)}>
          Prev
        </button>
        <p className="text-sm font-semibold text-em-200 tabular-nums" role="status" aria-atomic="true">
          <span className="sr-only">Coach </span>{active + 1} / {count}
        </p>
        <button type="button" className={controlClass} aria-label="Next coach" aria-controls="coach-cards" aria-disabled={active === count - 1} onClick={() => goTo(active + 1)}>
          Next
        </button>
      </div>
      <ul id="coach-cards" ref={list} onScroll={updatePosition} className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 lg:grid lg:snap-none lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:pb-0">
        {gym.trainers.map((t, i) => (
          <li key={t.id} className="w-full shrink-0 snap-start last:snap-end sm:w-[56%] lg:w-auto">
            <Reveal delay={i * 0.07} className="h-full">
              <article className="card group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[6/7] w-full overflow-hidden bg-em-900">
                  <img src={t.photo} width={600} height={700} alt={`${t.name}, ${t.role.toLowerCase()} (demo photo)`} loading="lazy" decoding="async" className="size-full object-cover brightness-110 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-em-950 via-em-950/90 to-transparent px-5 pt-9 pb-4">
                    <h3 className="text-4xl text-em-50">{t.name}</h3>
                    <p className="mt-1 text-em-200">{t.role}</p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <ul className="flex flex-wrap gap-2">
                    {t.focus.map((f) => (
                      <li key={f} className="rounded-full bg-em-900 px-3 py-1 text-sm font-semibold text-em-100 ring-1 ring-em-700">{f}</li>
                    ))}
                  </ul>
                  <p className="mt-auto flex items-baseline gap-2 pt-6">
                    <span className="font-display text-6xl font-black leading-none text-em-400">{t.years}</span>
                    <span className="text-em-200">years coaching</span>
                  </p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
