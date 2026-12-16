import { clinic } from "@/content/clinic";
import { whatsappHref } from "@/lib/links";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { T } from "@/components/ui/Ph";
import { WhatsAppButton } from "@/components/ui/Buttons";

export function Packages() {
  if (!clinic.fees.show) return null;
  return (
    <Section
      id="fees"
      eyebrow="Packages & fees"
      title={
        <>
          Clear <em className="accent-word">prices</em>
        </>
      }
      lead={clinic.fees.note}
    >
      <div className="grid items-stretch gap-5 md:grid-cols-3">
        {clinic.packages.map((p, i) => {
          const dark = p.featured;
          return (
            <Reveal key={p.name} delay={i * 0.08} className={dark ? "md:-my-4" : ""}>
              <div
                className={`flex h-full flex-col rounded-[var(--radius-card)] p-7 sm:p-8 ${
                  dark
                    ? "bg-brand-900 text-white shadow-[0_0_0_1px_rgb(151_193_187/0.5),0_0_60px_-8px_rgb(95_156_151/0.55),0_30px_60px_-24px_rgb(11_34_39/0.7)]"
                    : "glass shadow-[var(--shadow-card)]"
                }`}
              >
                <h3 className={`text-3xl ${dark ? "text-white" : "text-ink"}`}>{p.name}</h3>
                <p className="mt-6 flex items-baseline gap-2">
                  <span className="font-serif text-6xl leading-none tracking-tight">
                    <T v={p.price} />
                  </span>
                  <span className={`text-base ${dark ? "text-brand-200" : "text-ink-mute"}`}>{p.unit}</span>
                </p>
                <ul className="mt-6 mb-8 space-y-3">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-base">
                      <svg aria-hidden viewBox="0 0 24 24" className={`mt-0.5 size-5 shrink-0 ${dark ? "text-brand-300" : "text-brand-700"}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <WhatsAppButton
                    href={whatsappHref(`Hi, I'd like to book: ${p.name} (${p.price}, ${p.unit}). Name: ___ Preferred time: ___`)}
                    className={`w-full ${dark ? "!bg-white !text-ink hover:!bg-brand-100" : ""}`}
                  >
                    Book
                  </WhatsAppButton>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
      {clinic.demo && <p className="mt-6 text-center text-sm text-ink-mute">Sample prices · demo</p>}
    </Section>
  );
}
