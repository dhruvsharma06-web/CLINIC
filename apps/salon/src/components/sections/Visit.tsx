"use client";
import { useSyncExternalStore } from "react";
import { salon } from "@/content/salon";
import { directionsHref, instagramHref } from "@/lib/links";
import { openStatus, zoned, DAYS, pretty, minuteNow, subscribeMinute } from "@/lib/time";
import { Section } from "@/components/ui/Section";
import { BookButton, CallLink } from "@/components/ui/Buttons";
import { Reveal } from "@demos/ui/Reveal";

const range = (h: string) => (h === "Closed" ? "Closed" : h.split("-").map(pretty).join(" – "));

function Hours() {
  const m = useSyncExternalStore(subscribeMinute, minuteNow, () => null);
  const at = m === null ? null : new Date(m * 60000);
  const today = at ? DAYS[zoned(at).dow] : null;
  const status = at ? openStatus(at) : null;
  return (
    <div className="card h-full p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[2.2rem]">Hours</h3>
        <span aria-live="polite" className={`inline-flex min-h-9 items-center gap-2 rounded-full px-3.5 font-medium ${status ? (status.open ? "bg-blush-950 text-blush-50" : "bg-blush-100 text-blush-900 ring-1 ring-blush-300") : "invisible"}`}>
          <span aria-hidden className={`size-2 rounded-full ${status?.open ? "bg-blush-300" : "bg-blush-500"}`} />
          {status?.label ?? "Open now"}
        </span>
      </div>
      <ul className="mt-6 flex flex-col">
        {salon.hours.map((h) => {
          const on = h.day === today;
          const closed = h.hours === "Closed";
          return (
            <li key={h.day} className={`flex min-h-12 items-center justify-between rounded-xl px-3 text-[1.0625rem] ${on ? "bg-blush-950 text-blush-50" : ""}`}>
              <span className={on ? "font-semibold" : ""}>
                {h.day}
                {on && <span className="ml-2 text-sm font-normal text-blush-300">today</span>}
              </span>
              <span className={closed && !on ? "text-blush-600" : ""}>{range(h.hours)}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Visit() {
  const a = salon.address;
  return (
    <Section id="visit" lines={["Find us", <em key="e">in Bandra</em>]} lead={a.landmark + "."}>
      <div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
        <Reveal>
          <div className="card flex h-full flex-col gap-6 overflow-hidden p-3 sm:p-4">
            <iframe title={`Map showing ${salon.name} in ${a.locality}`} src={a.embedSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-72 w-full rounded-[1.25rem] border-0 sm:h-80 lg:h-full lg:min-h-[22rem]" />
            <div className="flex flex-col gap-5 px-3 pb-3 sm:px-4 sm:pb-4">
              <address className="font-display text-[1.9rem] not-italic leading-[1.1]">
                {a.line}, {a.locality}
                <br />
                {a.city} {a.pin}
              </address>
              <div className="flex flex-wrap items-center gap-2.5">
                <a href={directionsHref()} target="_blank" rel="noopener noreferrer" className="press inline-flex min-h-12 items-center gap-2 rounded-full bg-blush-950 px-6 font-semibold text-blush-50 hover:bg-blush-900">
                  Get directions
                </a>
                <CallLink className="min-h-12 px-5 text-blush-950 ring-1 ring-blush-950/20 hover:bg-blush-100">Call {salon.contact.phoneDisplay}</CallLink>
                <a href={instagramHref()} target="_blank" rel="noopener noreferrer" className="press inline-flex min-h-12 items-center gap-2 rounded-full px-5 font-semibold text-blush-950 ring-1 ring-blush-950/20 hover:bg-blush-100">
                  <svg viewBox="0 0 24 24" className="size-5" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                  </svg>
                  {salon.social.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex h-full flex-col gap-5">
            <Hours />
            <div className="flex flex-col items-start gap-4 rounded-[1.75rem] bg-blush-100 p-6 sm:p-8">
              <p className="font-display text-[2rem] leading-[1.05]">
                Your chair is <em>waiting.</em>
              </p>
              <BookButton />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
