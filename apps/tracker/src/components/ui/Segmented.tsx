"use client";

import { useRef } from "react";

/** Single-choice chip group with radio semantics and arrow-key navigation. */
export function Segmented<T extends string>({
  label, value, options, onChange, id, size = "md",
}: {
  label: string;
  value: T;
  options: readonly { id: T; name: string; extra?: string }[];
  onChange: (v: T) => void;
  id?: string;
  size?: "md" | "lg";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (i: number) => {
    const n = options.length;
    const next = options[(i + n) % n];
    onChange(next.id);
    requestAnimationFrame(() => ref.current?.querySelector<HTMLButtonElement>(`[data-v="${CSS.escape(next.id)}"]`)?.focus());
  };
  return (
    <div ref={ref} role="radiogroup" aria-label={label} id={id} className="flex flex-wrap gap-2">
      {options.map((o, i) => {
        const on = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={on}
            data-v={o.id}
            tabIndex={on || (!options.some((x) => x.id === value) && i === 0) ? 0 : -1}
            className={`chip ${size === "lg" ? "min-h-11 flex-col items-start justify-center gap-0 rounded-xl px-3.5 py-1.5 text-left" : ""}`}
            onClick={() => onChange(o.id)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                e.preventDefault();
                move(i + 1);
              } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                e.preventDefault();
                move(i - 1);
              }
            }}
          >
            <span>{o.name}</span>
            {o.extra && <span className={`tnum text-[13px] ${on ? "text-ink-300" : "text-ink-500"}`}>{o.extra}</span>}
          </button>
        );
      })}
    </div>
  );
}
