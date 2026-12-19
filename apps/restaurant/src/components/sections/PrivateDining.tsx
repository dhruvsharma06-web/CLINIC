import { restaurant, inr } from "@/content/restaurant";
import { whatsappHref, PRIVATE_HELLO } from "@/lib/links";
import { InverseButton, SampleTag } from "@/components/ui/Buttons";
import { Reveal } from "@demos/ui/Reveal";

const p = restaurant.privateDining;

/** Private dining & events: one big card, the room, capacity and two set menus. */
export function PrivateDining() {
  return (
    <section id="private" aria-labelledby="private-h" className="scroll-mt-16 px-4 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="card-solid grid overflow-hidden lg:grid-cols-[1.05fr_1fr]">
            <figure className="zoom relative min-h-[18rem] overflow-hidden sm:min-h-[24rem]">
              <img src={p.photo} alt="A long table seen from above, shared plates and glasses raised in a toast" width={1280} height={720} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(46,15,24,.9),transparent_55%)] lg:bg-[linear-gradient(to_right,transparent_55%,rgba(46,15,24,1))]" />
              <ul className="absolute bottom-0 left-0 flex flex-wrap gap-2 p-5 sm:p-7">
                <li className="rounded-full bg-black/45 px-4 py-2 font-semibold backdrop-blur-md">Up to {p.seated} seated</li>
                <li className="rounded-full bg-black/45 px-4 py-2 font-semibold backdrop-blur-md">{p.standing} standing</li>
              </ul>
            </figure>
            <div className="flex flex-col gap-7 p-6 sm:p-10">
              <div>
                <p className="text-lg text-wine-300">Private dining and events</p>
                <h2 id="private-h" className="mt-2 text-[clamp(2.8rem,6vw,5rem)]">
                  {p.room}
                </h2>
                <p className="mt-4 max-w-md text-lg text-wine-200">Birthdays, team dinners, roka lunches. A room of your own with its own tandoor service.</p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {p.menus.map((m) => (
                  <li key={m.name} className="rounded-2xl bg-wine-950/60 p-5">
                    <p className="font-display text-3xl">{m.name}</p>
                    <p className="tnum mt-1 text-wine-100">
                      <span className="font-display text-2xl font-semibold">{inr(m.price)}</span> per {m.per}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-wine-200">
                      {m.courses.map((c) => (
                        <li key={c} className="flex gap-2.5">
                          <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-wine-400" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-4">
                <InverseButton href={whatsappHref(PRIVATE_HELLO)}>Plan a private dinner</InverseButton>
                {restaurant.demo && <SampleTag>Sample prices</SampleTag>}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
