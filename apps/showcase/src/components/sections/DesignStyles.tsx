"use client";
import { useState, type CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import { STYLES, STYLE_GROUPS, TONES } from "@/content/styles";
import { StyleSample } from "@/components/styles/StyleSample";
import { TonePicker } from "@/components/styles/TonePicker";
import { MixTwo } from "@/components/styles/MixTwo";
import "@/components/styles/styles.css";

export function DesignStyles() {
  const [tone, setTone] = useState<{ h: number; k: number }>({ h: TONES[0].h, k: TONES[0].k });
  return (
    <Section id="styles" className="relative isolate" title="Pick a look" lead="Every tile is live. Press it, hover it, then change the colour tone.">
      <div aria-hidden className="pointer-events-none absolute left-8 top-1/4 -z-10 h-72 w-2/3 rounded-full bg-v-400/30 blur-3xl" />
      <div className="tone-wall" style={{ "--h": tone.h, "--k": tone.k } as CSSProperties}>
        <div className="z-20 lg:sticky lg:top-20">
          <TonePicker h={tone.h} k={tone.k} onChange={(h, k) => setTone({ h, k })} />
        </div>
        {STYLE_GROUPS.map((g) => (
          <div key={g} className="mt-12">
            <h3 className="text-3xl sm:text-4xl">{g}</h3>
            <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {STYLES.filter((s) => s.group === g).map((s) => (
                <li key={s.id} className="glass flex flex-col rounded-3xl p-3">
                  <div className="h-[260px] overflow-hidden rounded-2xl">
                    <StyleSample variant={s.id} />
                  </div>
                  <div className="flex flex-1 flex-col gap-1 px-2 pb-2 pt-4">
                    <h4 className="font-display text-2xl font-extrabold tracking-tight">{s.name}</h4>
                    <p className="text-base text-v-800">Suits: {s.suits}</p>
                    <a
                      href={s.examples}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex min-h-11 items-center pt-2 text-base font-semibold text-v-700 underline underline-offset-4"
                    >
                      See real examples<span className="sr-only"> of {s.name} (opens in a new tab)</span>
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="mt-16">
          <MixTwo />
        </div>
      </div>
    </Section>
  );
}
