import Image from "next/image";
import { clinic } from "@/content/clinic";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { T } from "@/components/ui/Ph";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { CountUp } from "./hero/CountUp";

export function About() {
  const { doctor, stats } = clinic;
  return (
    <Section id="about" eyebrow="Meet your physio" title="Care that starts with listening">
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-12">
        <Reveal className="lg:col-span-5 lg:row-span-2">
          {doctor.photo ? (
            <Card tone="white" className="relative min-h-80 overflow-hidden !p-0 lg:h-full">
              <Image
                src={doctor.photo}
                alt={`Portrait of ${doctor.name}`}
                fill
                unoptimized
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </Card>
          ) : (
            <Card tone="deep" className="relative flex min-h-80 flex-col items-center justify-center gap-5 overflow-hidden text-center lg:h-full">
              <div aria-hidden className="absolute -left-10 -top-10 size-48 rounded-full bg-brand-700/60" />
              <div aria-hidden className="absolute -bottom-16 -right-10 size-64 rounded-full bg-brand-600/40" />
              <div aria-hidden className="absolute right-8 top-10 size-16 rounded-full border-4 border-brand-400/50" />
              <div className="relative flex size-32 items-center justify-center rounded-full bg-brand-50/10 ring-1 ring-brand-300/40 backdrop-blur">
                <Icon name="stethoscope" className="size-16 text-brand-100" />
              </div>
              <p className="relative text-base">
                <T v="[ADD DOCTOR PHOTO]" />
              </p>
            </Card>
          )}
        </Reveal>

        <div className="grid gap-4 sm:gap-5 lg:col-span-7">
          <Reveal delay={0.06}>
            <Card tone="white" className="flex flex-col gap-3">
              <h3 className="text-3xl font-semibold text-ink sm:text-4xl">
                <T v={doctor.name} />
              </h3>
              <p className="text-lg font-semibold text-brand-700">
                <T v={doctor.degrees} />
              </p>
              <p className="inline-flex items-center gap-2 text-base text-ink-soft">
                <Icon name="activity" className="size-5 shrink-0 text-brand-500" />
                <T v={doctor.specialisation} />
              </p>
            </Card>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            <Reveal delay={0.12}>
              <Card tone="tint" className="flex h-full flex-col justify-between gap-3">
                <Icon name="award" className="size-8 text-brand-700" />
                <div>
                  <p className="text-base font-semibold text-brand-800">Reg. No.</p>
                  <p className="text-xl font-semibold text-ink">
                    <T v={doctor.registrationNo} />
                  </p>
                </div>
              </Card>
            </Reveal>
            <Reveal delay={0.18}>
              <Card tone="white" className="flex h-full flex-col justify-between gap-3">
                <Icon name="clock" className="size-8 text-brand-500" />
                <div>
                  <p className="font-serif text-6xl font-semibold text-brand-800">
                    {stats.yearsExperience == null ? (
                      <T v="[ADD]" className="!text-base" />
                    ) : (
                      <CountUp value={stats.yearsExperience} />
                    )}
                  </p>
                  <p className="text-base font-semibold text-ink-soft">Years of experience</p>
                </div>
              </Card>
            </Reveal>
          </div>

          <Reveal delay={0.24}>
            <Card tone="glass" className="relative overflow-hidden bg-brand-100/60">
              <span aria-hidden className="absolute right-6 top-0 font-serif text-9xl leading-none text-brand-300/60">
                &ldquo;
              </span>
              <blockquote className="relative font-serif text-2xl font-medium text-ink sm:text-3xl">
                <T v={doctor.note} />
              </blockquote>
            </Card>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
