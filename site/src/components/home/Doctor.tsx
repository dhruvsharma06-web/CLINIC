import { clinic, isPlaceholder } from "@/content/clinic";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { T } from "@/components/ui/Ph";
import { Float } from "./parts/Float";

function initials(name: string) {
  const words = name
    .replace(/\(.*?\)/g, "")
    .replace(/\b(dr|mr|ms|mrs)\.?\s/gi, "")
    .trim()
    .split(/\s+/);
  return words.map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}

export function Doctor() {
  const { doctor, stats } = clinic;
  const rows: { k: string; v: string | number | null }[] = [
    { k: "Experience", v: stats.yearsExperience != null ? `${stats.yearsExperience} years` : null },
    { k: "Practising since", v: stats.sinceYear },
    { k: "Registration no.", v: doctor.registrationNo },
    { k: "Specialisation", v: doctor.specialisation },
  ].filter((r) => r.v != null || r.k === "Registration no.");

  return (
    <Section
      id="doctor"
      eyebrow="Your physio"
      title={
        <>
          Meet your <em className="accent-word">physio.</em>
        </>
      }
    >
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
        <Reveal className="lg:col-span-5">
          <Card className="relative h-full min-h-[22rem] overflow-hidden !bg-gradient-to-br from-brand-100 via-brand-200 to-brand-300 !p-0">
            <svg aria-hidden viewBox="0 0 400 440" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" fill="none">
              {[70, 120, 170, 220].map((r) => (
                <circle key={r} cx="200" cy="230" r={r} stroke="white" strokeOpacity={0.55 - r / 600} strokeWidth="1.5" />
              ))}
              <path d="M40 440c0-90 70-140 160-140s160 50 160 140z" fill="var(--brand-700)" fillOpacity="0.9" />
              <circle cx="200" cy="215" r="62" fill="var(--brand-800)" />
            </svg>
            <div className="relative grid min-h-[22rem] place-items-center">
              <p role="img" aria-label={`${doctor.name}, illustrated portrait`} className="mt-[-3rem] font-serif text-6xl text-white">
                {initials(doctor.name)}
              </p>
            </div>
            <Float x={6} y={-10} duration={5} className="absolute bottom-5 left-5 right-5">
              <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3">
                <Icon name="stethoscope" className="size-6 text-brand-700" />
                <span className="text-base font-semibold text-ink">
                  <T v={doctor.degrees} />
                </span>
              </div>
            </Float>
          </Card>
        </Reveal>

        <div className="grid gap-4 lg:col-span-7 lg:gap-5">
          <Reveal delay={0.08}>
            <Card tone="glass" className="h-full">
              <h3 className="text-4xl text-ink sm:text-5xl">
                <T v={doctor.name} />
              </h3>
              <p className="mt-2 text-lg text-ink-soft">
                <T v={doctor.degrees} />
              </p>
              <dl className="mt-6">
                {rows.map((r) => (
                  <div key={r.k} className="note-row">
                    <dt className="eyebrow">{r.k}</dt>
                    <dd className="text-right text-base font-semibold text-ink">
                      <T v={r.v} />
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>
          </Reveal>
          {!isPlaceholder(doctor.note) && (
            <Reveal delay={0.16}>
              <Card tone="deep" className="relative h-full overflow-hidden">
                <Float className="absolute -right-16 -top-20 size-64 rounded-full bg-[radial-gradient(closest-side,var(--color-brand-400),transparent)] opacity-[.30]" />
                <figure className="relative">
                  <span aria-hidden className="font-serif text-7xl leading-none text-brand-300">“</span>
                  <blockquote className="-mt-4 font-serif text-3xl italic leading-tight sm:text-4xl">
                    {doctor.note}
                  </blockquote>
                  <figcaption className="mt-5 text-base text-brand-200">
                    <T v={doctor.name} />
                  </figcaption>
                </figure>
              </Card>
            </Reveal>
          )}
        </div>
      </div>
    </Section>
  );
}
