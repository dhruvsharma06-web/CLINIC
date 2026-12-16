import { clinic, isPlaceholder } from "@/content/clinic";
import { directionsHref } from "@/lib/links";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { T } from "@/components/ui/Ph";
import { Icon } from "@/components/ui/Icon";
import { CallButton, GhostLink, WhatsAppButton } from "@/components/ui/Buttons";
import { HoursTable } from "./parts4/HoursTable";

export function Visit() {
  const a = clinic.address;
  const hasMap = !isPlaceholder(a.mapsEmbedSrc);
  const dirIsPh = isPlaceholder(a.mapsUrl);

  return (
    <Section id="visit" eyebrow="Visit us" title="Find the clinic">
      <div className="grid gap-4 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <Card className="flex h-full flex-col gap-4">
            <Icon name="map" className="size-8 text-brand-600" />
            <p className="text-xl font-semibold text-brand-900">
              <T v={a.line} />
            </p>
            <p className="text-base">
              Landmark: <T v={a.landmark} />
            </p>
            <p className="text-base">
              <T v={a.access} />
            </p>
            <div className="mt-auto pt-2">
              <GhostLink href={directionsHref()} external={!dirIsPh}>
                Get directions
              </GhostLink>
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-2 lg:row-span-2">
          <Card tone="tint" className="h-full">
            <div className="mb-3 flex items-center gap-2 text-brand-900">
              <Icon name="clock" className="size-6" />
              <h3 className="text-xl font-semibold">Timings</h3>
            </div>
            <HoursTable />
          </Card>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-3">
          {hasMap ? (
            <Card className="h-full overflow-hidden p-0 sm:p-0">
              <iframe
                src={a.mapsEmbedSrc}
                title="Map to the clinic"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-80 w-full border-0"
              />
            </Card>
          ) : (
            <Card className="flex h-80 flex-col items-center justify-center gap-3 border-2 border-dashed border-brand-300 text-center">
              <Icon name="map" className="size-12 text-brand-500" />
              <p className="text-base">
                <T v="[ADD GOOGLE MAPS EMBED]" />
              </p>
            </Card>
          )}
        </Reveal>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <WhatsAppButton />
        <CallButton>Call the clinic</CallButton>
      </div>
    </Section>
  );
}
