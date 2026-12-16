import { clinic } from "@/content/clinic";
import { OpenNow } from "@/components/home/OpenNow";
import { CallButton, WhatsAppButton } from "@/components/ui/Buttons";
import { T } from "@/components/ui/Ph";
import { Radar } from "./Radar";

export function VisitHero() {
  return (
    <section aria-labelledby="visit-hero-title" className="relative overflow-hidden pb-12 pt-28 sm:pb-20 sm:pt-36">
      <Radar className="absolute -right-[30%] top-8 hidden w-[min(34rem,110vw)] sm:block sm:-right-[8%] sm:top-12 sm:opacity-100 lg:right-[2%]" />
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6">
        <p className="eyebrow mb-4">Visit &amp; book</p>
        <h1 id="visit-hero-title" className="text-[3.4rem] text-ink sm:text-8xl lg:text-9xl">
          Come <em className="accent-word">visit</em>.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ink-soft sm:text-xl">
          {clinic.name} is in <T v={clinic.locality} />, <T v={clinic.city} />. Book a slot or walk in during open hours.
        </p>
        <div className="mt-6 inline-flex min-h-11 items-center rounded-full bg-white/80 px-4 text-[0.95rem] font-medium text-ink shadow-[var(--shadow-float)] ring-1 ring-line backdrop-blur">
          <OpenNow />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <WhatsAppButton />
          <CallButton>Call us</CallButton>
        </div>
      </div>
    </section>
  );
}
