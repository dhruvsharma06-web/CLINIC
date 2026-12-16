import { clinic } from "@/content/clinic";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { T } from "@/components/ui/Ph";
import { CallButton, WhatsAppButton } from "@/components/ui/Buttons";
import { Blobs } from "./hero/Blobs";
import { HeroTitle } from "./hero/HeroTitle";
import { PainFinder } from "./hero/PainFinder";
import { StatTiles } from "./hero/StatTiles";

export function Hero() {
  const { doctor, stats } = clinic;
  return (
    <section id="top" className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50 to-brand-100 pb-12 pt-24 sm:pb-16 sm:pt-28">
      <Blobs />
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-12">
          <div className="rise lg:col-span-7">
            <Card tone="white" className="flex h-full flex-col gap-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
                Physiotherapy · <T v={clinic.locality} />
              </p>
              <HeroTitle text={clinic.tagline} />
              <p className="text-lg text-ink-soft">Back, neck, knee, shoulder and sports injuries.</p>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex min-h-10 items-center gap-2 rounded-full bg-brand-100 px-4 text-base font-semibold text-brand-900">
                  <Icon name="stethoscope" className="size-5" />
                  <T v={doctor.name} />
                  <span aria-hidden>·</span>
                  <T v={doctor.degrees} />
                </span>
                <span className="inline-flex min-h-10 items-center gap-2 rounded-full bg-brand-50 px-4 text-base font-semibold text-brand-900 ring-1 ring-brand-200">
                  <Icon name="star" className="size-5 text-brand-600" />
                  {stats.googleRating == null ? (
                    <T v="[ADD Google rating]" />
                  ) : (
                    <span>
                      <T v={stats.googleRating} /> on Google
                    </span>
                  )}
                </span>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <WhatsAppButton />
                <CallButton>Call now</CallButton>
              </div>
            </Card>
          </div>

          <div className="rise lg:col-span-5 lg:row-span-2" style={{ animationDelay: "0.08s" }}>
            <PainFinder />
          </div>

          <div className="rise lg:col-span-7" style={{ animationDelay: "0.16s" }}>
            <StatTiles />
          </div>
        </div>
      </div>
    </section>
  );
}
