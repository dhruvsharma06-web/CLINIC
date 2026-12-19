"use client";
import { useRef, useState } from "react";
import { restaurant } from "@/content/restaurant";
import { useNow } from "@/lib/clock";
import { placeNow, slotsFor } from "@/lib/hours";
import { reserveHref } from "@/lib/links";
import { ReserveButton } from "@/components/ui/Buttons";
import { Mark } from "@/components/chrome/TopBar";
import { Reveal } from "@demos/ui/Reveal";

const R = restaurant.reserve;
const fmt = (d: Date) => d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });

function Chip({ on, onClick, children, className = "" }: { on: boolean; onClick: () => void; children: React.ReactNode; className?: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`press inline-flex min-h-11 shrink-0 items-center justify-center rounded-full px-4 font-semibold transition-colors ${on ? "bg-wine-50 text-wine-950" : "bg-wine-950/50 text-wine-100 ring-1 ring-wine-700 hover:bg-wine-800"} ${className}`}
    >
      {children}
    </button>
  );
}

function Label({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-3">
      <h3 className="font-sans text-lg font-semibold tracking-normal">{children}</h3>
      {aside}
    </div>
  );
}

/** Reservation builder: pick a day, a slot, guests and occasion; the WhatsApp message writes itself. */
export function Reserve() {
  const now = useNow();
  const local = now ? placeNow(now) : null;
  const [dayIdx, setDayIdx] = useState<number | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState<string>(R.occasions[0]);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const strip = useRef<HTMLDivElement>(null);
  const more = () => strip.current?.scrollBy({ left: strip.current.clientWidth * 0.7, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  const days = !local
    ? []
    : Array.from({ length: R.days }, (_, i) => {
      const d = new Date(local);
      d.setDate(local.getDate() + i);
      d.setHours(0, 0, 0, 0);
      return { d, slots: slotsFor(d, local) };
      });

  const firstOpen = days.findIndex((x) => x.slots.length > 0);
  const di = dayIdx ?? (firstOpen < 0 ? 0 : firstOpen);
  const day = days[di];
  const slots = day?.slots ?? [];
  const fallback = slots.find((s) => s.value >= "20:00") ?? slots[0];
  const slot = slots.find((s) => s.value === time) ?? fallback;

  const dateLabel = day ? (di === 0 ? `Today, ${fmt(day.d)}` : di === 1 ? `Tomorrow, ${fmt(day.d)}` : fmt(day.d)) : "___";
  const message = [
    `Hi ${restaurant.name}! I'd like to reserve a table.`,
    `Date: ${dateLabel}`,
    `Time: ${slot ? slot.label : "___"}`,
    `Guests: ${guests}`,
    ...(occasion !== R.occasions[0] ? [`Occasion: ${occasion}`] : []),
    `Name: ${name.trim() || "___"}`,
    ...(note.trim() ? [`Note: ${note.trim()}`] : []),
  ].join("\n");

  const input = "min-h-12 w-full rounded-xl bg-wine-950/60 px-4 text-base text-wine-50 ring-1 ring-wine-700 placeholder:text-wine-400 focus:outline-none focus:ring-2 focus:ring-wine-200";

  return (
    <section id="reserve" aria-labelledby="reserve-h" className="relative isolate scroll-mt-16 overflow-hidden px-4 py-24 sm:px-8 sm:py-32">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_85%_10%,rgba(140,51,70,.28),transparent_70%)]" />
      <div className="mx-auto max-w-7xl">
        <h2 id="reserve-h" className="text-[clamp(3rem,8vw,6.25rem)]">
          Reserve <span className="italic text-wine-300">a table</span>
        </h2>
        <p className="mt-5 max-w-xl text-lg text-wine-200 sm:text-xl">Pick a night and a time. We confirm every booking personally on WhatsApp.</p>

        <div className="mt-12 grid items-start gap-5 lg:mt-16 lg:grid-cols-[1.35fr_1fr]">
          <Reveal className="min-w-0">
            <div className="card flex flex-col gap-9 p-5 sm:p-8">
              <div>
                <Label aside={<span className="text-wine-300">Next {R.days} days</span>}>Day</Label>
                <div className="relative">
                <div ref={strip} className="no-bar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 pr-16 sm:-mx-8 sm:px-8 sm:pr-16 [mask-image:linear-gradient(to_right,#000_calc(100%-4rem),transparent)] lg:[mask-image:none]">
                  {days.length === 0
                    ? Array.from({ length: 7 }, (_, i) => <span key={i} className="h-[4.5rem] w-[4.25rem] shrink-0 rounded-2xl bg-wine-950/50" aria-hidden />)
                    : days.map((x, i) => {
                        const on = i === di;
                        const closed = x.slots.length === 0;
                        return (
                          <button
                            key={i}
                            type="button"
                            disabled={closed}
                            aria-pressed={on}
                            aria-label={`${fmt(x.d)}${closed ? ", no tables left" : ""}`}
                            onClick={() => {
                              setDayIdx(i);
                              setTime(null);
                            }}
                            className={`press flex h-[4.5rem] w-[4.25rem] shrink-0 flex-col items-center justify-center rounded-2xl transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${on ? "bg-wine-50 text-wine-950" : "bg-wine-950/50 text-wine-100 ring-1 ring-wine-700 hover:bg-wine-800"}`}
                          >
                            <span className="text-sm font-medium">{i === 0 ? "Today" : x.d.toLocaleDateString("en-IN", { weekday: "short" })}</span>
                            <span className="tnum font-display text-[1.7rem] font-semibold leading-none">{x.d.getDate()}</span>
                          </button>
                        );
                      })}
                </div>
                {days.length > 0 && (
                  <button type="button" onClick={more} aria-label="Show later dates" className="press absolute -right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-wine-50 text-xl text-wine-950 shadow-lg sm:-right-4 lg:hidden">
                    <span aria-hidden>›</span>
                  </button>
                )}
                </div>
              </div>

              <div>
                <Label aside={day && <span className="text-wine-300">{fmt(day.d)}</span>}>Time</Label>
                {days.length > 0 && slots.length === 0 ? (
                  <p className="text-wine-200">No slots left on this day. Try another night.</p>
                ) : (
                  (["Lunch", "Dinner"] as const).map((svc) => {
                    const s = slots.filter((x) => x.service === svc);
                    if (!s.length) return null;
                    return (
                      <div key={svc} className="mt-3 first:mt-0">
                        <p className="mb-2 text-sm font-medium text-wine-300">{svc}</p>
                        <div className="flex flex-wrap gap-2">
                          {s.map((x) => (
                            <Chip key={x.value} on={slot?.value === x.value} onClick={() => setTime(x.value)} className="tnum min-w-[5.5rem]">
                              {x.label}
                            </Chip>
                          ))}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="grid gap-9 sm:grid-cols-[auto_1fr]">
                <div>
                  <Label>Guests</Label>
                  <div className="inline-flex items-center gap-1 rounded-full bg-wine-950/50 p-1 ring-1 ring-wine-700" role="group" aria-label="Number of guests">
                    <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} disabled={guests <= 1} className="press grid size-11 place-items-center rounded-full text-2xl hover:bg-wine-800 disabled:opacity-30" aria-label="One guest fewer">
                      −
                    </button>
                    <span className="tnum min-w-12 text-center font-display text-3xl font-semibold" aria-live="polite">
                      {guests}
                    </span>
                    <button type="button" onClick={() => setGuests((g) => Math.min(R.maxGuests, g + 1))} disabled={guests >= R.maxGuests} className="press grid size-11 place-items-center rounded-full text-2xl hover:bg-wine-800 disabled:opacity-30" aria-label="One more guest">
                      +
                    </button>
                  </div>
                  {guests >= R.maxGuests && (
                    <p className="mt-2 text-sm text-wine-200">
                      Bigger group? <a href="#private" className="underline underline-offset-4">Private dining</a>
                    </p>
                  )}
                </div>
                <div>
                  <Label>Occasion</Label>
                  <div className="flex flex-wrap gap-2">
                    {R.occasions.map((o) => (
                      <Chip key={o} on={occasion === o} onClick={() => setOccasion(o)}>
                        {o}
                      </Chip>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 font-semibold">
                  Your name
                  <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={60} className={input} />
                </label>
                <label className="flex flex-col gap-1.5 font-semibold">
                  Note <span className="sr-only">(optional)</span>
                  <input value={note} onChange={(e) => setNote(e.target.value)} maxLength={120} placeholder="Window seat, high chair…" className={input} />
                </label>
              </div>
            </div>
          </Reveal>

          {/* Live preview of the WhatsApp message */}
          <Reveal delay={0.1} className="min-w-0 lg:sticky lg:top-28">
            <div className="card-solid overflow-hidden shadow-[0_40px_80px_-40px_rgba(0,0,0,.9)]">
              <div className="flex items-center gap-3 bg-wine-800/70 px-5 py-4">
                <Mark className="size-10" />
                <div className="leading-tight">
                  <p className="font-semibold">{restaurant.name}</p>
                  <p className="text-sm text-wine-200">WhatsApp · {restaurant.contact.phoneDisplay}</p>
                </div>
              </div>
              <div className="bg-[radial-gradient(rgba(235,198,204,.06)_1px,transparent_1px)] [background-size:14px_14px] px-4 py-6 sm:px-6">
                <p className="mx-auto mb-4 w-fit rounded-full bg-wine-950/70 px-3 py-1 text-sm text-wine-200">Your message preview</p>
                <div className="relative ml-auto max-w-[92%] rounded-2xl rounded-tr-md bg-wine-700 px-4 pb-6 pt-3 text-[1.02rem] leading-relaxed text-wine-50 shadow-lg">
                  <p className="whitespace-pre-line" aria-live="polite">
                    {message}
                  </p>
                  <span className="absolute bottom-1.5 right-3 text-xs text-wine-200">✓✓</span>
                </div>
              </div>
              <div className="p-4 pt-0 sm:p-6 sm:pt-0">
                <ReserveButton href={reserveHref(message)} className="w-full">
                  Send on WhatsApp
                </ReserveButton>
                <p className="mt-3 text-center text-sm text-wine-300">Nothing is booked until we reply to confirm.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
