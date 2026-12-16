import { clinic } from "@/content/clinic";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { T } from "@/components/ui/Ph";
import { CallButton } from "@/components/ui/Buttons";

export function Faq() {
  const { fees } = clinic;
  return (
    <Section id="faq" eyebrow="FAQ" title="Questions, answered">
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-3 lg:col-span-2">
          {clinic.faq.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i, 5) * 0.06}>
              <Card as="details" className="group p-0 sm:p-0">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-[var(--radius-card)] px-5 py-3 text-lg font-semibold text-brand-900 marker:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:px-7 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <svg
                    viewBox="0 0 24 24"
                    className="size-6 shrink-0 text-brand-600 transition-transform duration-300 group-open:rotate-45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <p className="px-5 pb-5 text-base leading-relaxed sm:px-7">
                  <T v={f.a} />
                </p>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <Card tone="deep" className="flex flex-col gap-5 lg:sticky lg:top-24">
            {fees.show ? (
              <>
                <p className="text-base font-medium uppercase tracking-widest text-brand-200">Consultation from</p>
                <p className="font-serif text-6xl font-semibold leading-none">
                  <T v={fees.consultationFrom} />
                </p>
              </>
            ) : (
              <>
                <p className="text-2xl font-semibold">
                  <T v={fees.note} />
                </p>
                <CallButton tone="light">Call us</CallButton>
              </>
            )}
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
