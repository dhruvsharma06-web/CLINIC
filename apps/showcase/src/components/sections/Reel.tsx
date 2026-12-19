"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { useReducedMotion } from "@demos/ui/motion";

const SLIDES = site.reel.map((r) => ({ ...r, demo: site.demos.find((d) => d.id === r.id)! }));
const HOLD = 5200;

/**
 * Showreel: each demo's real desktop first screen in a browser frame.
 * Slides crossfade with a slow push; tabs show progress and switch on click.
 * Auto-advance only while on screen, not hovered, and only when motion is allowed.
 */
export function Reel() {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (n: number) => {
    if (n === i) return;
    setPrev(i);
    setI(n);
  };
  const auto = !reduced && seen && !paused;
  const s = SLIDES[i];

  return (
    <section ref={ref} id="reel" aria-labelledby="reel-h" className="reel relative overflow-hidden bg-v-950 px-4 pb-24 pt-28 text-white sm:px-8 sm:pb-28 sm:pt-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(117,82,234,.28),transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-v-50" />
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="reel-h" className="max-w-3xl text-[clamp(2.6rem,7vw,5.5rem)]">
            One studio. <span className="text-v-300">Every mood.</span>
          </h2>
          <p className="max-w-sm text-xl text-v-200">Real first screens from the demos. Yours gets its own look.</p>
        </div>

        <div
          className="mt-10 sm:mt-14"
          onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* Browser frame */}
          <div className="reel-frame rounded-[1.25rem] bg-v-900 p-1.5 ring-1 ring-white/10 sm:rounded-[1.75rem] sm:p-2">
            <div className="flex items-center gap-3 px-3 py-2 sm:px-4 sm:py-3" aria-hidden>
              <span className="flex gap-1.5">
                <i className="size-2.5 rounded-full bg-white/20" />
                <i className="size-2.5 rounded-full bg-white/20" />
                <i className="size-2.5 rounded-full bg-white/20" />
              </span>
              <span className="mx-auto truncate rounded-full bg-white/5 px-4 py-1 text-xs font-semibold text-v-200 ring-1 ring-white/10 sm:text-sm">
                {s.demo.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.demo
              </span>
              <span className="w-[42px]" />
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[0.9rem] bg-v-950 sm:rounded-[1.25rem]">
              {SLIDES.map((r, n) => {
                const state = n === i ? "on" : n === prev ? "under" : "off";
                return (
                  <img
                    key={r.id}
                    src={r.shot}
                    width={1280}
                    height={800}
                    alt={`${r.demo.type} demo, ${r.demo.name}: first screen`}
                    loading={n === 0 ? "eager" : "lazy"}
                    decoding="async"
                    data-state={state}
                    aria-hidden={n !== i}
                    className="reel-slide absolute inset-0 size-full object-cover object-top"
                  />
                );
              })}
              <div aria-hidden className="reel-sheen pointer-events-none absolute inset-0" key={`sheen-${i}`} />
              <div aria-hidden className="film-grain pointer-events-none absolute inset-0" />
            </div>
          </div>

          {/* Caption + tabs */}
          <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
            <p className="text-lg text-v-200" aria-live="polite">
              <span className="font-semibold text-white">{s.demo.name}</span> · {s.demo.type} · <span className="text-v-300">{s.mood}</span>
            </p>
            <div role="tablist" aria-label="Choose a demo" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
              {SLIDES.map((r, n) => (
                <button
                  key={r.id}
                  role="tab"
                  aria-selected={n === i}
                  onClick={() => go(n)}
                  className={`relative min-h-12 shrink-0 overflow-hidden rounded-full px-5 font-semibold ring-1 transition-colors ${n === i ? "bg-white/10 text-white ring-white/30" : "text-v-200 ring-white/10 hover:text-white hover:ring-white/25"}`}
                >
                  {r.demo.type}
                  {n === i && !reduced && (
                    <span
                      aria-hidden
                      key={`bar-${i}`}
                      className="reel-bar absolute inset-x-0 bottom-0 h-0.5 origin-left bg-v-300"
                      style={{ animationDuration: `${HOLD}ms`, animationPlayState: auto ? "running" : "paused" }}
                      onAnimationEnd={() => go((i + 1) % SLIDES.length)}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
