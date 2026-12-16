import { clinic } from "@/content/clinic";
import { homeVisitHref } from "@/lib/links";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { T } from "@/components/ui/Ph";
import { WhatsAppButton } from "@/components/ui/Buttons";
import { PinMap } from "./parts3/PinMap";

export function HomeVisits() {
  if (!clinic.homeVisits.offered) return null;
  return (
    <Section id="home-visits" eyebrow="Home visits" title="Physio at your doorstep">
      <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <Card tone="tint" className="flex h-full flex-col gap-5 overflow-hidden">
            <div className="h-56 overflow-hidden rounded-2xl sm:h-72">
              <PinMap />
            </div>
            <h3 className="text-2xl font-semibold">Areas we visit</h3>
            <ul className="flex flex-wrap gap-2">
              {clinic.homeVisits.areas.map((a) => (
                <li key={a} className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-base font-medium">
                  <Icon name="map" className="size-5 text-brand-700" />
                  <T v={a} />
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
        <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-2">
          <Reveal delay={0.1} className="flex-1">
            <Card tone="deep" className="flex h-full flex-col gap-4">
              <span className="inline-flex size-16 items-center justify-center rounded-2xl bg-brand-800 text-brand-100">
                <Icon name="home" className="size-9" />
              </span>
              <h3 className="text-2xl font-semibold">Days we visit</h3>
              <p className="flex items-center gap-2 text-lg">
                <Icon name="calendar" className="size-6 shrink-0 text-brand-200" />
                <T v={clinic.homeVisits.days} />
              </p>
            </Card>
          </Reveal>
          <Reveal delay={0.2}>
            <Card className="flex flex-col items-start gap-4">
              <p className="text-lg">Can&apos;t travel? We come to you.</p>
              <WhatsAppButton href={homeVisitHref()}>Book a home visit</WhatsAppButton>
            </Card>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
