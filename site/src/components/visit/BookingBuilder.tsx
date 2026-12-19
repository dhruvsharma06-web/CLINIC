"use client";

import { useState } from "react";
import { clinic } from "@/content/clinic";
import { whatsappHref } from "@/lib/links";
import { WhatsAppButton } from "@/components/ui/Buttons";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { availableSlots, openDays, slotRange, slotsForDay, type Slot } from "./hours";

const chip =
  "inline-flex min-h-11 cursor-pointer select-none items-center justify-center rounded-full bg-white px-4 text-base font-medium text-ink ring-1 ring-line transition-[background-color,color,box-shadow,transform] duration-200 hover:ring-brand-300 peer-checked:bg-brand-700 peer-checked:text-white peer-checked:ring-brand-700 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-brand-600 peer-disabled:cursor-not-allowed peer-disabled:opacity-40 peer-disabled:hover:ring-line";
const field =
  "min-h-12 w-full rounded-2xl bg-white px-4 text-base text-ink ring-1 ring-line placeholder:text-ink-mute focus:ring-2 focus:ring-brand-600";

export function BookingBuilder() {
  const [name, setName] = useState("");
  const [area, setArea] = useState("");
  const [day, setDay] = useState("");
  const [time, setTime] = useState<Slot | "">("");
  const [home, setHome] = useState(false);

  const daySlots = day ? slotsForDay(day) : availableSlots;
  const slot: Slot | "" = time && daySlots.includes(time) ? time : "";
  const range = day && slot ? slotRange(day, slot) : null;

  const when = [day, slot && (range ? `${slot} (${range})` : slot)].filter(Boolean).join(", ");
  const message = `Hi, I'd like to book ${home ? "a home visit" : "an appointment"}. Name: ${name.trim() || "___"} Problem: ${area || "___"} Preferred time: ${when || "___"}`;
  const offerHome = clinic.homeVisits.offered;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
      <Reveal>
        <Card as="form" tone="glass" onSubmit={(e) => e.preventDefault()} className="h-full space-y-7">
          <div>
            <label htmlFor="b-name" className="mb-2 block text-base font-semibold text-ink">Your name</label>
            <input id="b-name" type="text" autoComplete="name" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rohit" className={field} />
          </div>

          <div>
            <label htmlFor="b-area" className="mb-2 block text-base font-semibold text-ink">Area of pain</label>
            <select id="b-area" value={area} onChange={(e) => setArea(e.target.value)} className={field}>
              <option value="">Choose an area</option>
              {clinic.areas.map((a) => (
                <option key={a.area} value={a.label}>{a.label}</option>
              ))}
            </select>
          </div>

          <fieldset>
            <legend className="mb-2 text-base font-semibold text-ink">Preferred day</legend>
            <div className="flex flex-wrap gap-2">
              {openDays.map((d) => (
                <div key={d.day} className="relative">
                  <input id={`b-day-${d.day}`} type="radio" name="day" value={d.day} checked={day === d.day} onChange={() => setDay(d.day)} className="peer sr-only" />
                  <label htmlFor={`b-day-${d.day}`} className={chip}>{d.day}</label>
                </div>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-base font-semibold text-ink">Preferred time</legend>
            <div className="flex flex-wrap gap-2">
              {availableSlots.map((s) => (
                <div key={s} className="relative">
                  <input id={`b-time-${s}`} type="radio" name="time" value={s} checked={slot === s} disabled={!daySlots.includes(s)} onChange={() => setTime(s)} className="peer sr-only" />
                  <label htmlFor={`b-time-${s}`} className={chip}>{s}</label>
                </div>
              ))}
            </div>
            {day && <p className="mt-2 text-base text-ink-soft">Greyed-out times are not offered on {day}.</p>}
          </fieldset>

          {offerHome && (
            <div className="flex items-center justify-between gap-4 rounded-2xl bg-white/70 p-4 ring-1 ring-line">
              <div>
                <span id="b-home-l" className="block text-base font-semibold text-ink">Home visit?</span>
                <span id="b-home-d" className="block text-base text-ink-soft">{clinic.homeVisits.days}</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={home}
                aria-labelledby="b-home-l"
                aria-describedby="b-home-d"
                onClick={() => setHome((h) => !h)}
                className="flex h-11 w-14 shrink-0 cursor-pointer items-center rounded-full"
              >
                <span aria-hidden className={`relative h-8 w-full rounded-full transition-colors duration-300 ${home ? "bg-brand-700" : "bg-brand-500"}`}>
                  <span className={`absolute left-1 top-1 size-6 rounded-full bg-white shadow transition-transform duration-300 ${home ? "translate-x-6" : ""}`} />
                </span>
              </button>
            </div>
          )}
        </Card>
      </Reveal>

      <Reveal delay={0.1}>
        <Card tone="tint" className="flex h-full flex-col">
          <p className="eyebrow mb-3">Live preview</p>
          <div className="flex flex-1 flex-col rounded-2xl bg-white/45 p-4 ring-1 ring-line sm:p-5">
            <div className="mb-4 flex items-center gap-3 text-base">
              <span className="grid size-9 place-items-center rounded-full bg-brand-700 text-xs font-bold text-white">{clinic.shortName.slice(0, 1)}</span>
              <span className="font-medium text-ink">{clinic.shortName}</span>
            </div>
            <div role="group" aria-label="Message preview" className="ml-auto max-w-[92%] rounded-2xl rounded-tr-sm bg-white p-4 text-base leading-relaxed text-ink shadow-[var(--shadow-float)]">
              <p key={message} className="swap-in break-words">{message}</p>
              <p className="mt-2 text-right text-base text-ink-soft">Sent when you tap the button</p>
            </div>
          </div>
          <div className="mt-5 flex flex-col gap-3">
            <WhatsAppButton href={whatsappHref(message)} className="w-full text-base!">Send on WhatsApp</WhatsAppButton>
            <p className="text-base text-ink-soft">Nothing is stored. The message opens in WhatsApp for you to review.</p>
          </div>
        </Card>
      </Reveal>
    </div>
  );
}
