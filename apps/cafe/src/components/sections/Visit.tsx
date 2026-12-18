import { cafe } from "@/content/cafe";
import { directionsHref } from "@/lib/links";
import { CallLink, GhostButton, OrderButton } from "@/components/ui/Buttons";
import { OpenPill, WeekChart } from "./parts/WeekChart";

export function Visit() {
  const a = cafe.address;
  return (
    <section id="visit" aria-labelledby="visit-h" className="bg-bean-100 px-5 py-20 text-bean-950 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="visit-h" className="text-4xl sm:text-5xl">Come say hi</h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <div className="rounded-[1.75rem] bg-bean-950 p-6 text-bean-50 shadow-block">
              <p className="text-xl font-semibold leading-snug">{a.line}</p>
              <p className="mt-1 text-lg">{a.locality}, {a.city} {a.pin}</p>
              <p className="mt-3 rounded-2xl bg-bean-800 px-4 py-3 text-base">{a.landmark}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <GhostButton href={directionsHref()} tone="dark">Get directions</GhostButton>
                <CallLink className="bg-bean-50 px-6 text-bean-950">Call {cafe.contact.phoneDisplay}</CallLink>
              </div>
            </div>
            <div className="rounded-[1.75rem] bg-bean-200 p-6 shadow-block">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl">Opening hours</h3>
                <OpenPill />
              </div>
              <WeekChart />
            </div>
            <OrderButton className="self-start" />
          </div>
          <div className="min-h-80 overflow-hidden rounded-[1.75rem] bg-bean-300 shadow-block ring-4 ring-bean-950">
            <iframe src={a.embedSrc} title={`Map to ${cafe.name}, ${a.locality}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="size-full min-h-80 border-0" />
          </div>
        </div>
      </div>
    </section>
  );
}
