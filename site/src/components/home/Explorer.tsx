"use client";

import { useState } from "react";
import { clinic, type AreaInfo } from "@/content/clinic";
import { conditionHref } from "@/lib/links";
import { WhatsAppButton } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { Mannequin3D } from "@/components/three/Mannequin3D";
import type { Area } from "@/components/three/MannequinScene";

/**
 * SIGNATURE FEATURE: "Where does it hurt?" — area tabs (keyboard accessible) drive a
 * 3D mannequin (joints are also clickable) and a detail card with field notes.
 */
export function Explorer() {
  const [area, setArea] = useState<Area>("back");
  const info = clinic.areas.find((a) => a.area === area) as AreaInfo;

  return (
    <section id="explore" aria-labelledby="explore-title" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mb-8 max-w-3xl">
          <p className="eyebrow mb-4">Pain finder</p>
          <h2 id="explore-title" className="text-[2.6rem] text-ink sm:text-6xl lg:text-7xl">
            Where does it <em className="accent-word">hurt?</em>
          </h2>
          <p className="mt-5 text-lg text-ink-soft sm:text-xl">Pick an area, or tap a joint on the model.</p>
        </Reveal>

        <div
          role="tablist"
          aria-label="Body area"
          className="-mx-4 mb-6 flex snap-x gap-2.5 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
        >
          {clinic.areas.map((a) => {
            const on = a.area === area;
            return (
              <button
                key={a.area}
                role="tab"
                id={`tab-${a.area}`}
                aria-selected={on}
                aria-controls="explore-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setArea(a.area)}
                onKeyDown={(e) => {
                  const list = clinic.areas;
                  const i = list.findIndex((x) => x.area === a.area);
                  const to =
                    e.key === "ArrowRight" || e.key === "ArrowDown" ? (i + 1) % list.length
                    : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i - 1 + list.length) % list.length
                    : e.key === "Home" ? 0
                    : e.key === "End" ? list.length - 1
                    : -1;
                  if (to < 0) return;
                  e.preventDefault();
                  setArea(list[to].area);
                  document.getElementById(`tab-${list[to].area}`)?.focus();
                }}
                className={`min-h-14 shrink-0 snap-start rounded-2xl px-4 py-2.5 text-left transition-[background-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 ${
                  on ? "bg-brand-700 text-white shadow-[var(--shadow-lift)]" : "bg-white/80 text-ink ring-1 ring-line hover:bg-white"
                }`}
              >
                <span className="block text-[0.95rem] font-semibold">{a.label}</span>
                <span className={`block text-sm ${on ? "text-white/80" : "text-ink-mute"}`}>{a.sub}</span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-b from-white/80 to-brand-50/60 shadow-[var(--shadow-card)] lg:col-span-7">
            <Mannequin3D mode="explore" area={area} onSelect={setArea} className="h-[24rem] w-full sm:h-[32rem] lg:h-[38rem]" />
            <p className="pointer-events-none absolute bottom-4 left-5 rounded-full bg-white/80 px-3 py-1 text-sm text-ink-mute ring-1 ring-line">
              Showing: <span className="font-semibold text-ink">{info.label}</span>
            </p>
          </div>

          <div
            id="explore-panel"
            role="tabpanel"
            aria-labelledby={`tab-${area}`}
            tabIndex={0}
            className="rounded-[2rem] bg-white p-6 shadow-[var(--shadow-card)] ring-1 ring-line sm:p-8 lg:col-span-5"
          >
            <div key={area} className="swap-in">
              <h3 className="text-4xl text-ink sm:text-5xl">{info.label}</h3>
              <p className="accent-word mt-1 font-serif text-xl">{info.sub}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {info.tags.map((t) => (
                  <li key={t} className="rounded-full px-3 py-1 text-sm font-medium text-ink ring-1 ring-line">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-lg text-ink-soft">{info.summary}</p>

              <p className="mt-7 text-sm font-semibold text-ink">Field notes</p>
              <dl className="mt-1">
                {info.notes.map((n) => (
                  <div key={n.k} className="note-row">
                    <dt className="text-base text-ink-soft">{n.k}</dt>
                    <dd className="text-base font-semibold text-ink">{n.v}</dd>
                  </div>
                ))}
              </dl>

              <WhatsAppButton href={conditionHref(`${info.label} (${info.sub.toLowerCase()})`)} className="mt-7 w-full">
                Book an assessment
              </WhatsAppButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
