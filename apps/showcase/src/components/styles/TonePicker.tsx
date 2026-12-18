"use client";
import { TONES } from "@/content/styles";

const CHIPS = [
  { label: "Light", v: "--t-50" },
  { label: "Soft", v: "--t-200" },
  { label: "Mid", v: "--t-500" },
  { label: "Deep", v: "--t-700" },
  { label: "Text", v: "--t-900" },
  { label: "Accent", v: "--t-accent" },
];

/** Swatches + hue slider. The parent holds h/k and sets them on the wall container. */
export function TonePicker({ h, k, onChange }: { h: number; k: number; onChange: (h: number, k: number) => void }) {
  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-v-200 bg-white/90 p-4 shadow-sm backdrop-blur lg:flex-row lg:items-center lg:gap-6 lg:px-5 lg:py-2.5">
      <p className="text-lg font-bold lg:shrink-0">Colour tone</p>
      <div className="flex flex-wrap gap-1" role="group" aria-label="Colour tone presets">
        {TONES.map((t) => {
          const on = t.h === h && t.k === k;
          return (
            <button
              key={t.name}
              type="button"
              aria-pressed={on}
              aria-label={t.name}
              title={t.name}
              onClick={() => onChange(t.h, t.k)}
              className={`grid size-11 place-items-center rounded-full border-2 ${on ? "border-v-950" : "border-transparent"}`}
            >
              <span className="block size-8 rounded-full ring-1 ring-black/10" style={{ background: `oklch(55% ${0.14 * t.k} ${t.h})` }} />
            </button>
          );
        })}
      </div>
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <label className="shrink-0 text-base font-medium" htmlFor="tone-hue">
          Hue
        </label>
        <input
          id="tone-hue"
          type="range"
          min={0}
          max={360}
          value={h}
          onChange={(e) => onChange(Number(e.target.value), 1)}
          className="h-11 w-full min-w-0 cursor-pointer"
          style={{ accentColor: "var(--t-700)" }}
        />
      </div>
      <ul className="grid grid-cols-6 gap-1.5 lg:flex lg:shrink-0 lg:gap-1" aria-label="Current palette">
        {CHIPS.map((c) => (
          <li key={c.label} className="min-w-0" title={c.label}>
            <span className="block h-9 rounded-lg ring-1 ring-black/10 lg:size-8" style={{ background: `var(${c.v})` }} />
            <span className="mt-1 block truncate text-center text-xs text-v-800 lg:sr-only">{c.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
