"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { clinic, type Treatment } from "@/content/clinic";
import { conditionHref, extAttrs } from "@/lib/links";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { WhatsAppButton } from "@/components/ui/Buttons";
import { BodyMap } from "./BodyMap";

type Area = Treatment["area"];

const CHIPS: { area: Area; label: string }[] = [
  { area: "neck", label: "Neck" },
  { area: "shoulder", label: "Shoulder" },
  { area: "back", label: "Back" },
  { area: "knee", label: "Knee" },
  { area: "sports", label: "Sports injury" },
  { area: "other", label: "Other" },
];

/** SIGNATURE FEATURE: "Where does it hurt?" */
export function PainFinder() {
  const [area, setArea] = useState<Area>("back");
  const reduce = useReducedMotionSafe();
  const matches = clinic.treatments.filter((t) => t.area === area);
  const dur = reduce ? 0 : 0.28;

  return (
    <Card tone="glass" className="flex h-full flex-col gap-5 !p-5 sm:!p-8" aria-labelledby="pain-finder-title" as="section">
      <div>
        <p className="mb-1 text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Pain finder</p>
        <h2 id="pain-finder-title" className="text-3xl font-semibold text-ink sm:text-4xl">
          Where does it hurt?
        </h2>
        <p className="mt-2 text-base text-ink-soft">Tap the body or pick an area.</p>
      </div>

      <div className="grid items-center gap-5 sm:grid-cols-[9rem_1fr] lg:grid-cols-1">
        <BodyMap value={area} onSelect={setArea} />

        <div className="flex flex-col gap-4">
          <div role="group" aria-label="Body area" className="flex flex-wrap gap-2">
            {CHIPS.map((c) => {
              const on = c.area === area;
              return (
                <button
                  key={c.area}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setArea(c.area)}
                  className={`min-h-11 rounded-full px-4 text-base font-semibold transition-colors ${
                    on
                      ? "bg-brand-800 text-brand-50"
                      : "bg-white/80 text-brand-900 ring-1 ring-brand-200 hover:bg-brand-100"
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          <p className="sr-only" aria-live="polite">
            Showing: {matches.map((t) => t.title).join(", ")}
          </p>
          <div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={area}
                initial={{ opacity: 0, y: reduce ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -6 }}
                transition={{ duration: dur }}
                className="flex flex-col gap-3"
              >
                {matches.map((t) => (
                  <div key={t.id} className="rounded-2xl bg-white/80 p-4 ring-1 ring-brand-100">
                    <div className="flex items-start gap-3">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                        <Icon name={t.icon} className="size-6" />
                      </span>
                      <div>
                        <h3 className="text-xl font-semibold text-ink">{t.title}</h3>
                        <p className="mt-1 text-base text-ink-soft">{t.line}</p>
                      </div>
                    </div>
                    {matches.length > 1 && (
                      <a
                        href={conditionHref(t.title)}
                        {...extAttrs(conditionHref(t.title))}
                        className="mt-3 inline-flex min-h-11 items-center rounded-full bg-brand-100 px-4 text-base font-semibold text-brand-900 hover:bg-brand-200"
                      >
                        Book for {t.title}
                      </a>
                    )}
                  </div>
                ))}
                {matches.length === 1 && (
                  <WhatsAppButton href={conditionHref(matches[0].title)} className="w-full">
                    Book for {matches[0].title}
                  </WhatsAppButton>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <a
            href="#treatments"
            className="inline-flex min-h-11 items-center self-start text-base font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900"
          >
            See all treatments
          </a>
        </div>
      </div>
    </Card>
  );
}
