"use client";
import { useSyncExternalStore } from "react";
import { gym } from "@/content/gym";
import { directionsHref } from "@/lib/links";
import { openStatus, todayName } from "@/lib/hours";
import { Section } from "@/components/ui/Section";
import { TrialButton, CallLink } from "@/components/ui/Buttons";
import { Reveal } from "@demos/ui/Reveal";

const minute = () => Math.floor(Date.now() / 60000);
const sub = (cb: () => void) => {
  const t = setInterval(cb, 60000);
  return () => clearInterval(t);
};
const toMin = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + (m || 0);
};
const span = (h: string) => (h === "Closed" ? 0 : h.split(",").reduce((n, r) => { const [a, b] = r.trim().split("-"); return n + toMin(b) - toMin(a); }, 0));

function Hours() {
  const m = useSyncExternalStore(sub, minute, () => null);
  const at = m === null ? null : new Date(m * 60000);
  const today = at ? todayName(at) : null;
  const status = at ? openStatus(at) : null;
  const max = Math.max(...gym.hours.map((h) => span(h.hours)));
  return (
    <div className="card p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-4xl">Hours</h3>
        <span className={`inline-flex min-h-8 items-center rounded-full px-3 font-semibold ${status ? (status.open ? "bg-em-50 text-em-950" : "bg-em-900 text-em-200 ring-1 ring-em-700") : "invisible"}`} aria-live="polite">{status?.label ?? "Open now"}</span>
      </div>
      <ul className="mt-6 grid grid-cols-7 items-end gap-2 sm:gap-3">
        {gym.hours.map((h) => {
          const on = h.day === today;
          return (
            <li key={h.day} className="flex flex-col items-center gap-2">
              <div className="flex h-36 w-full items-end">
                <div className={`w-full rounded-t-lg ${on ? "bg-em-400" : "bg-em-800"}`} style={{ height: `${Math.max((span(h.hours) / max) * 100, 4)}%` }} />
              </div>
              <span className={`text-sm font-bold ${on ? "text-em-50" : "text-em-300"}`}>{h.day}</span>
              <span className="text-center text-xs leading-tight text-em-200">{(h.hours as string) === "Closed" ? "Closed" : h.hours.replace(/-/g, "–")}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}


export function Visit() {
  const a = gym.address;
  return (
    <Section id="visit" title={<>Come <span className="outline-text">train</span></>}>
      <div className="grid gap-4 lg:grid-cols-2">
        <Reveal>
          <div className="card flex h-full flex-col gap-6 p-6">
            <address className="text-2xl not-italic leading-snug">
              {gym.full}<br />{a.line}<br />{a.locality}, {a.city} {a.pin}
            </address>
            <p className="text-em-200">{a.landmark}</p>
            <iframe title={`Map showing ${gym.name} in ${a.locality}`} src={a.embedSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-64 w-full rounded-2xl border-0" />
            <div className="flex flex-wrap items-center gap-3">
              <a href={directionsHref()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full px-5 font-semibold ring-1 ring-em-300">Get directions</a>
              <CallLink className="px-4 ring-1 ring-em-700">Call {gym.contact.phoneDisplay}</CallLink>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex h-full flex-col gap-4">
            <Hours />
            <div className="card flex flex-1 flex-col items-start justify-center gap-4 p-6">
              <p className="font-display text-4xl font-black uppercase leading-none">Try a session first.</p>
              <TrialButton />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
