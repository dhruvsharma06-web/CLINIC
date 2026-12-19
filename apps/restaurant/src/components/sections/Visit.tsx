"use client";
import { restaurant } from "@/content/restaurant";
import { directionsHref } from "@/lib/links";
import { useNow } from "@/lib/clock";
import { DAYS, prettyRanges, todayName, type Day } from "@/lib/hours";
import { Section } from "@/components/ui/Section";
import { ReserveButton, CallLink, Arrow } from "@/components/ui/Buttons";
import { OpenNow } from "./OpenNow";
import { Reveal } from "@demos/ui/Reveal";

const WEEK: Day[] = [...DAYS.slice(1), DAYS[0]];

export function Visit() {
  const now = useNow();
  const today = now ? todayName(now) : null;
  const a = restaurant.address;
  return (
    <Section id="visit" title={<>Find <span className="italic text-wine-300">the fire</span></>}>
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
        <Reveal className="lg:col-span-7">
          <div className="card flex h-full flex-col gap-6 p-5 sm:p-7">
            <address className="font-display text-[clamp(1.8rem,3vw,2.4rem)] not-italic leading-[1.1]">
              {a.line}, {a.area}
              <br />
              <span className="text-wine-300">
                {a.locality}, {a.city} {a.pin}
              </span>
            </address>
            <p className="text-lg text-wine-200">{a.landmark}</p>
            <div className="relative min-h-72 flex-1 overflow-hidden rounded-2xl bg-wine-900">
              <iframe title={`Map showing ${restaurant.name} in ${a.locality}`} src={a.embedSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0 [filter:grayscale(.6)_contrast(1.05)_brightness(.85)]" />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a href={directionsHref()} target="_blank" rel="noopener noreferrer" className="press inline-flex min-h-12 items-center gap-2 rounded-full bg-wine-50 px-6 font-semibold text-wine-950 hover:bg-white">
                Get directions <Arrow />
              </a>
              <CallLink className="min-h-12 px-5 ring-1 ring-wine-50/30 hover:bg-wine-50/10">Call {restaurant.contact.phoneDisplay}</CallLink>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="flex h-full flex-col gap-4 lg:gap-5">
            <div className="card p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-4xl">Hours</h3>
                <OpenNow className="bg-wine-900 ring-1 ring-wine-700" />
              </div>
              <ul className="mt-5 flex flex-col">
                {WEEK.map((d) => {
                  const on = d === today;
                  return (
                    <li key={d} className={`flex items-baseline justify-between gap-4 rounded-xl px-3 py-2.5 ${on ? "bg-wine-800 text-wine-50" : "text-wine-200"}`}>
                      <span className="font-semibold">
                        {d}
                        {on && <span className="ml-2 text-sm font-medium text-wine-200">Today</span>}
                      </span>
                      <span className="tnum text-right">{prettyRanges(d) || "Closed"}</span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 text-sm text-wine-300">Kitchen closes 30 minutes before each service ends.</p>
            </div>
            <div className="card flex flex-1 flex-col items-start justify-center gap-5 p-5 sm:p-7">
              <p className="font-display text-[2.4rem] leading-none">The fire&apos;s lit at seven.</p>
              <ReserveButton />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
