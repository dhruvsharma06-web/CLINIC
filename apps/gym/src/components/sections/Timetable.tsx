"use client";
import { useState, useRef, useSyncExternalStore, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion, EASE_OUT } from "@demos/ui/motion";
import { gym } from "@/content/gym";
import { Section } from "@/components/ui/Section";
import { todayName } from "@/lib/hours";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
const FILTERS = [
  { id: "all", label: "All" },
  { id: "strength", label: "Strength" },
  { id: "cardio", label: "Cardio" },
  { id: "mobility", label: "Mobility" },
  { id: "dance", label: "Dance" },
] as const;
/** Ember shades only: different lightness per kind. */
const KIND_STYLE: Record<string, string> = {
  strength: "bg-em-600 text-white",
  cardio: "bg-em-400 text-em-950",
  mobility: "bg-em-800 text-em-100 ring-1 ring-em-600",
  dance: "bg-em-200 text-em-950",
};
const classById = new Map<string, { name: string; kind: string }>(gym.classes.map((c) => [c.id, c]));

const noop = () => () => {};
const useToday = () => useSyncExternalStore(noop, () => todayName(new Date()) as string, () => null);

/** `reduced` = no motion. Layout animation only runs once the visitor has used a filter. */
function Slots({ day, filter, reduced }: { day: string; filter: string; reduced: boolean }) {
  const slots = (gym.timetable[day] ?? []).filter(([, id]) => filter === "all" || classById.get(id)?.kind === filter);
  const t = reduced ? { duration: 0 } : { duration: 0.35, ease: EASE_OUT };
  return (
    <ul className="space-y-2">
      <AnimatePresence mode="popLayout" initial={false}>
        {slots.map(([time, id]) => {
          const c = classById.get(id)!;
          return (
            <motion.li
              key={`${time}-${id}`}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
              transition={t}
              className={`rounded-xl px-3 py-2.5 ${KIND_STYLE[c.kind]}`}
            >
              <span className="block text-sm font-bold tabular-nums">{time}</span>
              <span className="block font-semibold leading-tight">{c.name}</span>
              <span className="block text-sm capitalize">{c.kind}</span>
            </motion.li>
          );
        })}
      </AnimatePresence>
      {slots.length === 0 && <li className="px-1 py-3 text-em-200">No classes</li>}
    </ul>
  );
}

export function Timetable() {
  const reduced = useReducedMotion();
  const today = useToday();
  const [filter, setFilter] = useState<string>("all");
  const [touched, setTouched] = useState(false);
  const still = reduced || !touched;
  const [picked, setPicked] = useState<string | null>(null);
  const active = picked ?? today ?? "Mon";
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      const n = e.key === "Home" ? 0 : DAYS.length - 1;
      setPicked(DAYS[n]);
      tabs.current[n]?.focus();
    }
    if (!d) return;
    e.preventDefault();
    const n = (i + d + DAYS.length) % DAYS.length;
    setPicked(DAYS[n]);
    tabs.current[n]?.focus();
  };

  return (
    <Section id="timetable" title={<>This <span className="outline-text">week</span></>}>
      <div role="group" aria-label="Filter classes by type" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => {
              setTouched(true);
              setFilter(f.id);
            }}
            className="min-h-11 rounded-full px-5 font-semibold ring-1 ring-em-700 transition-colors aria-pressed:bg-em-600 aria-pressed:text-white aria-pressed:ring-em-500"
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Mobile: day picker */}
      <div className="mt-8 lg:hidden">
        <div role="tablist" aria-label="Day of the week" className="grid grid-cols-7 gap-1">
          {DAYS.map((d, i) => (
            <button
              key={d}
              ref={(el) => { tabs.current[i] = el; }}
              role="tab"
              id={`tt-tab-${d}`}
              aria-selected={active === d}
              aria-controls="tt-panel"
              tabIndex={active === d ? 0 : -1}
              onClick={() => setPicked(d)}
              onKeyDown={(e) => onKey(e, i)}
              className="relative min-h-11 rounded-lg text-sm font-bold ring-1 ring-em-800 aria-selected:bg-em-600 aria-selected:text-white aria-selected:ring-em-500"
            >
              {d}
              {today === d && <span className="absolute right-1 top-1 size-1.5 rounded-full bg-em-300" aria-label="today" />}
            </button>
          ))}
        </div>
        <div id="tt-panel" role="tabpanel" aria-labelledby={`tt-tab-${active}`} className="card mt-4 p-4">
          <Slots day={active} filter={filter} reduced={still} />
        </div>
      </div>

      {/* Desktop: 7 columns */}
      <div className="mt-10 hidden grid-cols-7 gap-3 lg:grid">
        {DAYS.map((d) => (
          <div key={d} className={`card p-3 ${today === d ? "!border-em-400 ring-2 ring-em-500/60" : ""}`}>
            <h3 className="mb-3 flex items-center justify-between text-2xl">
              {d}
              {today === d && <span className="rounded-full bg-em-600 px-2 py-0.5 font-sans text-xs font-bold normal-case text-white">Today</span>}
            </h3>
            <Slots day={d} filter={filter} reduced={still} />
          </div>
        ))}
      </div>
    </Section>
  );
}
