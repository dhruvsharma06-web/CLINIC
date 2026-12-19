"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { salon, inr, dur, type CategoryId } from "@/content/salon";
import { booking, useBooking, picked, totalFrom, totalMins } from "@/lib/booking";
import { Section } from "@/components/ui/Section";
import { SampleTag, Arrow } from "@/components/ui/Buttons";
import { Reveal } from "@demos/ui/Reveal";
import { EASE_OUT } from "@demos/ui/motion";

const CATS = salon.categories;

export function Services() {
  const [tab, setTab] = useState<CategoryId>("hair");
  const [touched, setTouched] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const b = useBooking();
  const cat = CATS.find((c) => c.id === tab)!;
  const list = salon.services.filter((s) => s.cat === tab);
  const count = b.services.length;

  const choose = (id: CategoryId) => {
    setTouched(true);
    setTab(id);
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + CATS.length) % CATS.length;
    choose(CATS[n].id);
    tabs.current[n]?.focus();
  };

  return (
    <Section
      id="services"
      className="pt-10! sm:pt-12! lg:pt-14!"
      lines={["The menu,", <em key="e">by the chair</em>]}
      lead="Five rooms of craft. Tap a service to add it to your appointment."
      aside={salon.demo ? <SampleTag>Sample prices</SampleTag> : undefined}
    >
      <Reveal>
        <div className="rail -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <div role="tablist" aria-label="Service categories" className="inline-flex gap-1 rounded-full bg-blush-100 p-1.5">
            {CATS.map((c, i) => {
              const on = c.id === tab;
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`tab-${c.id}`}
                  aria-selected={on}
                  aria-controls="svc-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => choose(c.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`relative min-h-12 rounded-full px-5 text-[1.0625rem] font-medium transition-colors duration-300 sm:px-7 ${on ? "text-blush-50" : "text-blush-900 hover:text-blush-950"}`}
                >
                  {on && (
                    <motion.span
                      layoutId={touched ? "svc-ind" : undefined}
                      className="absolute inset-0 -z-0 rounded-full bg-blush-950"
                      transition={{ type: "spring", duration: 0.5, bounce: 0.18 }}
                    />
                  )}
                  <span className="relative">{c.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <div id="svc-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-10 grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <Reveal className="wipe">
          <div className="arch arch-45 sweep relative mx-auto aspect-[4/5] w-full max-w-[28rem] bg-blush-200 lg:mx-0">
            <div className="wipe-in absolute inset-0">
              <AnimatePresence initial={false} mode="sync">
                <motion.img
                  key={cat.id}
                  src={cat.img}
                  alt={cat.alt}
                  width={576}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full object-cover"
                  initial={touched ? { opacity: 0, scale: 1.08, filter: "blur(10px)" } : false}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, filter: "blur(6px)" }}
                  transition={{ duration: 0.7, ease: EASE_OUT }}
                />
              </AnimatePresence>
            </div>
            <p className="glass-dark absolute inset-x-4 bottom-4 rounded-2xl px-4 py-3 text-[1.0625rem] leading-snug text-white">{cat.line}</p>
          </div>
        </Reveal>

        <div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={tab}
              initial={touched ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="flex flex-col"
            >
              {list.map((s) => {
                const on = b.services.includes(s.id);
                return (
                  <li key={s.id} className="border-b border-blush-200 last:border-b-0">
                    <div className="flex items-center gap-4 py-5 sm:gap-6">
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[1.75rem] leading-tight sm:text-[2rem]">{s.name}</h3>
                        <p className="mt-1 text-blush-700">
                          {s.note} · {dur(s.mins)}
                        </p>
                      </div>
                      <p className="shrink-0 text-right">
                        <span className="block text-sm text-blush-700">from</span>
                        <span className="font-display text-[1.6rem] leading-none">{inr(s.from)}</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => booking.toggle(s.id)}
                        aria-pressed={on}
                        aria-label={`${on ? "Remove" : "Add"} ${s.name} ${on ? "from" : "to"} your appointment`}
                        className={`press grid size-12 shrink-0 place-items-center rounded-full ring-1 ${on ? "bg-blush-950 text-blush-50 ring-blush-950" : "bg-white text-blush-950 ring-blush-950/20 hover:ring-blush-950/50"}`}
                      >
                        <svg viewBox="0 0 16 16" className="size-4" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          {on ? <path d="M3 8.5l3.2 3L13 4.5" /> : <path d="M8 3v10M3 8h10" />}
                        </svg>
                      </button>
                    </div>
                  </li>
                );
              })}
            </motion.ul>
          </AnimatePresence>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-blush-100 p-5" aria-live="polite">
            <p className="text-blush-900">
              {count === 0 ? (
                "Nothing added yet. Tap + on any service."
              ) : (
                <>
                  <strong className="font-semibold text-blush-950">{count} added</strong> · about {dur(totalMins(b))} · from {inr(totalFrom(b))}
                  <span className="sr-only">: {picked(b).map((s) => s.name).join(", ")}</span>
                </>
              )}
            </p>
            <a href="#book" className="press inline-flex min-h-12 items-center gap-2 rounded-full bg-blush-950 px-6 font-semibold text-blush-50 hover:bg-blush-900">
              Build your appointment <Arrow className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
