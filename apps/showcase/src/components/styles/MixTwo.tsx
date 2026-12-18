"use client";
import { useState } from "react";
import { STYLES, type StyleId } from "@/content/styles";
import { StyleSample } from "./StyleSample";

const sel = "mt-1 min-h-11 w-full rounded-xl border border-v-200 bg-white px-3 text-base";

/** Main style supplies the stage and layout; the extra adds its signature trait on top. */
export function MixTwo() {
  const [main, setMain] = useState<StyleId>("bento");
  const [extra, setExtra] = useState<StyleId>("glassmorphism");
  const opts = STYLES.map((s) => (
    <option key={s.id} value={s.id}>
      {s.name}
    </option>
  ));
  return (
    <div className="grid gap-6 rounded-3xl border border-v-200 bg-white p-4 sm:p-6 lg:grid-cols-[18rem_1fr]">
      <div>
        <h3 className="text-3xl">Mix two styles</h3>
        <p className="mt-2 text-base text-v-800">One main style, one extra. This is how two clients in the same trade get different sites.</p>
        <div className="mt-4 grid gap-3">
          <label className="block text-base font-medium">
            Main style
            <select value={main} onChange={(e) => setMain(e.target.value as StyleId)} className={sel}>{opts}</select>
          </label>
          <label className="block text-base font-medium">
            Extra style
            <select value={extra} onChange={(e) => setExtra(e.target.value as StyleId)} className={sel}>{opts}</select>
          </label>
        </div>
      </div>
      <div className="h-[22rem] overflow-hidden rounded-2xl" role="group" aria-label="Combined style preview">
        <StyleSample key={`${main}-${extra}`} variant={main} extra={extra} big />
      </div>
    </div>
  );
}
