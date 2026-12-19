import type { ReactNode } from "react";
import { gym } from "@/content/gym";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@demos/ui/Reveal";

const S = { fill: "none", stroke: "currentColor", strokeWidth: 3.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Pictograms follow the order of gym.facilities: rack, turf, cardio, boxing, shower, bike. */
const icons: ReactNode[] = [
  <g key="rack" {...S}><path d="M14 54V10M50 54V10M10 54h8M46 54h8M14 22h36M8 30h48" /><rect x="22" y="26" width="20" height="8" rx="2" /></g>,
  <g key="turf" {...S}><path d="M6 46h52M12 46l4-14M22 46l-2-22M32 46l3-18M42 46l-3-12M52 46l-4-16" /></g>,
  <g key="tread" {...S}><path d="M6 50h40l6-6M20 50l8-24h14M42 26l-4-14h-8" /><circle cx="14" cy="50" r="3" /><circle cx="40" cy="50" r="3" /></g>,
  <g key="glove" {...S}><path d="M18 30c0-10 6-18 16-18s14 8 14 18v10a10 10 0 0 1-10 10H26a8 8 0 0 1-8-8Z" /><path d="M20 54h26M18 34h12" /></g>,
  <g key="shower" {...S}><path d="M12 54V24a12 12 0 0 1 24 0M30 24h18M32 36v4M40 36v8M48 36v4M24 36v8" /></g>,
  <g key="bike" {...S}><circle cx="14" cy="42" r="10" /><circle cx="50" cy="42" r="10" /><path d="M14 42l10-18h16l10 18M24 24l8 18M38 16h8M26 20h-6" /></g>,
];
const sizes = ["sm:col-span-2 sm:row-span-2 min-h-72", "min-h-52", "min-h-52", "sm:col-span-2 min-h-52", "min-h-44", "min-h-44"];

export function Facilities() {
  return (
    <Section id="facilities" title={<>Built for <span className="outline-text">heavy days</span></>}>
      <ul className="grid auto-rows-fr gap-4 sm:grid-cols-4">
        {gym.facilities.map((f, i) => (
          <Reveal as="li" key={f} delay={i * 0.06} className={sizes[i % sizes.length]}>
            <div className={`card group relative isolate flex h-full flex-col justify-between gap-6 overflow-hidden p-6 ${i === 0 ? "bg-em-900/60" : ""}`}>
              {gym.facilityPhotos[i] && (
                <>
                  <img
                    src={gym.facilityPhotos[i].src}
                    width={gym.facilityPhotos[i].w}
                    height={gym.facilityPhotos[i].h}
                    alt={gym.facilityPhotos[i].alt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.23,1,.32,1)] group-hover:scale-[1.06]"
                  />
                  <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-em-950 via-em-950/55 to-em-950/10" />
                </>
              )}
              <svg viewBox="0 0 64 64" className={`${i === 0 ? "size-20 sm:size-28" : "size-14"} text-em-300 drop-shadow`} aria-hidden>{icons[i % icons.length]}</svg>
              <p className={`font-display font-black uppercase leading-none ${i === 0 ? "text-5xl sm:text-6xl" : "text-3xl"}`}>{f}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
