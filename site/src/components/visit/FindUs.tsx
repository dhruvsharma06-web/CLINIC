import { clinic } from "@/content/clinic";
import { directionsHref } from "@/lib/links";
import { GhostLink } from "@/components/ui/Buttons";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { T } from "@/components/ui/Ph";
import { Timings } from "./Timings";

export function FindUs() {
  const access = clinic.address.access.split("·").map((s) => s.trim()).filter(Boolean);
  return (
    <Section id="visit" eyebrow="Find us" title={<>Easy to <em className="accent-word">reach</em></>} lead="Address, map and opening hours in one place.">
      <div className="grid gap-5 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Card tone="glass" className="h-full">
            <span className="grid size-12 place-items-center rounded-2xl bg-brand-100 text-brand-700"><Icon name="map" className="size-6" /></span>
            <h3 className="mt-5 text-3xl text-ink">Address</h3>
            <p className="mt-3 text-lg text-ink"><T v={clinic.address.line} />, <T v={clinic.locality} />, <T v={clinic.city} /> <T v={clinic.address.postalCode} /></p>
            <p className="mt-1 text-base text-ink-soft"><T v={clinic.address.landmark} /></p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {access.map((a) => (
                <li key={a} className="inline-flex min-h-9 items-center rounded-full bg-white px-3 text-sm font-medium text-ink ring-1 ring-line">{a}</li>
              ))}
            </ul>
            <GhostLink href={directionsHref()} external className="mt-6">Get directions</GhostLink>
          </Card>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <Card className="h-full overflow-hidden p-0 sm:p-0">
            <iframe
              title={`Map showing ${clinic.name}, ${clinic.locality}`}
              src={clinic.address.mapsEmbedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-80 w-full rounded-[var(--radius-card)] border-0 grayscale transition-[filter] duration-500 hover:grayscale-0 focus:grayscale-0 lg:h-full lg:min-h-96"
            />
          </Card>
        </Reveal>

        <Reveal delay={0.04} className="lg:col-span-12">
          <Card tone="glass">
            <div className="mb-4 flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-100 text-brand-700"><Icon name="clock" className="size-6" /></span>
              <h3 className="text-3xl text-ink">Timings</h3>
            </div>
            <div className="mx-auto max-w-2xl"><Timings /></div>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
