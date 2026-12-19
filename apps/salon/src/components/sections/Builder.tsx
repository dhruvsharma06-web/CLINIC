"use client";
import { useId, useSyncExternalStore, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { salon, inr, dur } from "@/content/salon";
import { booking, useBooking, picked, totalMins, totalFrom, bookingMessage } from "@/lib/booking";
import { nextDays, slotsFor, pretty, minuteNow, subscribeMinute, closedDays } from "@/lib/time";
import { bookHref } from "@/lib/links";
import { Section } from "@/components/ui/Section";
import { BookButton, SampleTag } from "@/components/ui/Buttons";
import { Reveal } from "@demos/ui/Reveal";
import { EASE_OUT } from "@demos/ui/motion";

const chip =
  "flex min-h-11 cursor-pointer select-none items-center gap-2 rounded-full bg-white px-4 text-blush-950 ring-1 ring-blush-950/15 transition-[background-color,color,box-shadow,transform] duration-200 active:scale-[.97] hover:ring-blush-950/40 peer-checked:bg-blush-950 peer-checked:text-blush-50 peer-checked:ring-blush-950 peer-focus-visible:outline peer-focus-visible:outline-[2.5px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-plum";

function Step({ n, title, hint, children }: { n: number; title: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <fieldset className="border-t border-blush-200 pt-7 first:border-t-0 first:pt-0">
      <legend className="flex w-full flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-display text-[1.9rem] leading-none">
          <span className="mr-2 italic text-blush-500">{n}.</span>
          {title}
        </span>
        {hint && <span className="text-blush-700">{hint}</span>}
      </legend>
      <div className="mt-5">{children}</div>
    </fieldset>
  );
}

export function Builder() {
  const uid = useId();
  const b = useBooking();
  const m = useSyncExternalStore(subscribeMinute, minuteNow, () => null);
  const now = m === null ? null : new Date(m * 60000);
  const days = now ? nextDays(now, salon.booking.days) : null;
  const day = days?.find((d) => d.key === b.day && !d.closed) ?? null;
  const mins = totalMins(b);
  const slots = day && now ? slotsFor(day, mins, now) : [];
  const time = b.time && slots.includes(b.time) ? b.time : null;
  const dayLabel = day ? `${day.wd} ${day.date} ${day.month}` : null;
  const timeLabel = time ? pretty(time) : null;
  const message = bookingMessage(b, dayLabel, timeLabel);
  const list = picked(b);
  const ready = list.length > 0 && day && time && b.name.trim();
  const missing = [!list.length && "a service", !day && "a day", !time && "a time", !b.name.trim() && "your name"].filter(Boolean) as string[];

  return (
    <Section
      id="book"
      tone="bg-blush-100/60"
      lines={["Build your", <em key="e">appointment</em>]}
      lead="Pick services, a stylist and a time. We confirm the slot with you on WhatsApp."
    >
      <div className="grid gap-6 lg:grid-cols-[1.3fr_.7fr] lg:items-start lg:gap-8">
        <Reveal>
          <div className="card flex flex-col gap-8 p-5 sm:p-8">
            <Step n={1} title="Services" hint="Choose one or more">
              <div className="flex flex-col gap-5">
                {salon.categories.map((c) => (
                  <div key={c.id}>
                    <p className="mb-2.5 text-sm font-medium uppercase tracking-[0.14em] text-blush-700">{c.label}</p>
                    <div className="flex flex-wrap gap-2">
                      {salon.services
                        .filter((s) => s.cat === c.id)
                        .map((s) => (
                          <label key={s.id} className="relative">
                            <input type="checkbox" className="peer sr-only" checked={b.services.includes(s.id)} onChange={() => booking.toggle(s.id)} />
                            <span className={chip}>
                              {s.name}
                              <span className="hidden text-[0.9rem] opacity-70 sm:inline">{inr(s.from)}</span>
                            </span>
                          </label>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </Step>

            <Step n={2} title="Stylist">
              <div className="flex flex-wrap gap-2">
                {[{ id: "any", name: "Any stylist", role: "First available", img: "" }, ...salon.stylists].map((s) => (
                  <label key={s.id} className="relative">
                    <input type="radio" name={`${uid}-st`} className="peer sr-only" checked={b.stylist === s.id} onChange={() => booking.stylist(s.id)} />
                    <span className={`${chip} min-h-14 pl-1.5 pr-5`}>
                      {s.img ? (
                         
                        <img src={s.img} alt="" width={44} height={44} loading="lazy" decoding="async" className="size-11 rounded-full object-cover" />
                      ) : (
                        <span aria-hidden className="grid size-11 place-items-center rounded-full bg-blush-200 font-display text-lg italic text-blush-900">
                          ∗
                        </span>
                      )}
                      <span className="flex flex-col leading-tight">
                        <span className="font-medium">{s.name}</span>
                        <span className="text-[0.85rem] opacity-75">{s.role}</span>
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </Step>

            <Step n={3} title="Day" hint={`Closed on ${closedDays.join(", ")}`}>
              {days ? (
                <div className="grid grid-cols-5 gap-2 sm:gap-2.5">
                  {days.map((d) => (
                    <label key={d.key} className="relative">
                      <input type="radio" name={`${uid}-day`} className="peer sr-only" disabled={d.closed} checked={b.day === d.key && !d.closed} onChange={() => booking.day(d.key)} aria-label={`${d.wd} ${d.date} ${d.month}${d.closed ? ", closed" : ""}`} />
                      <span
                        className={`flex min-h-[4.75rem] flex-col items-center justify-center rounded-2xl ring-1 transition-[background-color,color,transform] duration-200 peer-checked:bg-blush-950 peer-checked:text-blush-50 peer-checked:ring-blush-950 peer-focus-visible:outline peer-focus-visible:outline-[2.5px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-plum ${
                          d.closed ? "cursor-not-allowed bg-blush-100 text-blush-700 ring-transparent" : "cursor-pointer bg-white ring-blush-950/15 hover:ring-blush-950/40 active:scale-[.97]"
                        }`}
                      >
                        <span className="text-[0.85rem] font-medium">{d.today ? "Today" : d.wd}</span>
                        <span className={`font-display text-[1.65rem] leading-none ${d.closed ? "line-through decoration-1" : ""}`}>{d.date}</span>
                        <span className="text-[0.8rem]">{d.closed ? "Closed" : d.month}</span>
                      </span>
                    </label>
                  ))}
                </div>
              ) : (
                <div aria-hidden className="grid grid-cols-5 gap-2">
                  {Array.from({ length: salon.booking.days }, (_, i) => (
                    <span key={i} className="h-[4.75rem] rounded-2xl bg-blush-100" />
                  ))}
                </div>
              )}
            </Step>

            <Step n={4} title="Time" hint={mins ? `Slots fit ${dur(mins)} before closing` : undefined}>
              {!day ? (
                <p className="rounded-2xl bg-blush-100 px-4 py-3.5 text-blush-800">Pick a day to see open times.</p>
              ) : slots.length === 0 ? (
                <p className="rounded-2xl bg-blush-100 px-4 py-3.5 text-blush-800">No slots left that day for this booking. Try the next day.</p>
              ) : (
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-6">
                  {slots.map((t) => (
                    <label key={t} className="relative">
                      <input type="radio" name={`${uid}-time`} className="peer sr-only" checked={time === t} onChange={() => booking.time(t)} />
                      <span className={`${chip} justify-center whitespace-nowrap px-2`}>{pretty(t)}</span>
                    </label>
                  ))}
                </div>
              )}
            </Step>

            <Step n={5} title="Your name">
              <label htmlFor={`${uid}-name`} className="sr-only">
                Your name
              </label>
              <input
                id={`${uid}-name`}
                value={b.name}
                onChange={(e) => booking.name(e.target.value)}
                autoComplete="given-name"
                placeholder="First name"
                className="min-h-14 w-full rounded-2xl bg-blush-50 px-5 text-lg text-blush-950 ring-1 ring-blush-950/15 placeholder:text-blush-600 focus:ring-blush-950/50 focus:outline-none focus-visible:outline focus-visible:outline-[2.5px] focus-visible:outline-plum"
              />
            </Step>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:sticky lg:top-24">
          <aside aria-label="Your appointment" className="glass flex flex-col gap-5 rounded-[1.75rem] bg-white/70 p-5 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-[2rem]">Your visit</h3>
              {list.length > 0 && (
                <button type="button" onClick={() => booking.clear()} className="press min-h-11 rounded-full px-4 text-blush-800 underline-offset-4 hover:underline">
                  Clear
                </button>
              )}
            </div>

            {list.length === 0 ? (
              <p className="text-blush-800">No services yet. Add from the list or the menu above.</p>
            ) : (
              <ul className="flex flex-col gap-1">
                <AnimatePresence initial={false}>
                  {list.map((s) => (
                    <motion.li
                      key={s.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 16 }}
                      transition={{ duration: 0.3, ease: EASE_OUT }}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="min-w-0">
                        {s.name} <span className="text-blush-700">· {dur(s.mins)}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-1">
                        <span>{inr(s.from)}</span>
                        <button type="button" onClick={() => booking.toggle(s.id)} aria-label={`Remove ${s.name}`} className="grid size-11 place-items-center rounded-full text-blush-700 hover:bg-blush-100 hover:text-blush-950">
                          <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                            <path d="M4 4l8 8M12 4l-8 8" />
                          </svg>
                        </button>
                      </span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}

            <div className="grid grid-cols-2 gap-3 rounded-2xl bg-blush-100 p-4">
              <p>
                <span className="block text-sm text-blush-700">Total time</span>
                <span className="whitespace-nowrap font-display text-[1.45rem] leading-tight sm:text-[1.75rem]">{mins ? dur(mins) : "–"}</span>
              </p>
              <p>
                <span className="block text-sm text-blush-700">From</span>
                <span className="whitespace-nowrap font-display text-[1.45rem] leading-tight sm:text-[1.75rem]">{inr(totalFrom(b))}</span>
              </p>
              {salon.demo && (
                <p className="col-span-2">
                  <SampleTag>Sample prices</SampleTag>
                </p>
              )}
            </div>

            <div role="group" aria-label="WhatsApp message preview">
              <p className="mb-2 text-sm font-medium text-blush-700">Your WhatsApp message</p>
              <div className="relative rounded-2xl rounded-tr-md bg-white p-4 text-[0.98rem] leading-relaxed text-blush-950 shadow-[0_10px_30px_-20px_rgba(67,42,37,.5)]">
                <p className="whitespace-pre-line break-words">{message}</p>
              </div>
            </div>

            <BookButton href={bookHref(message)} className="w-full">
              Send on WhatsApp
            </BookButton>
            <p className="text-blush-800" aria-live="polite">
              {ready ? "Ready. Opens WhatsApp with this message." : `Still to add: ${missing.join(", ")}.`}
            </p>
          </aside>
        </Reveal>
      </div>
    </Section>
  );
}
