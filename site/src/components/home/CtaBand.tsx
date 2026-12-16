import { WhatsAppButton, CallButton } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { OpenNow } from "./OpenNow";
import { Float } from "./parts/Float";

const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E\")";

export function CtaBand() {
  return (
    <section id="book" aria-labelledby="cta-title" className="px-4 pb-16 pt-6 sm:px-6 sm:pb-24">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-600 via-brand-800 to-ink px-6 py-16 text-center text-white sm:px-12 sm:py-24">
          <Float className="absolute -left-20 -top-24 size-96 rounded-full bg-brand-300/40 blur-3xl" />
          <Float className="absolute -bottom-32 -right-16 size-[28rem] rounded-full bg-brand-400/30 blur-3xl" x={-30} y={-20} duration={9} />
          <Float className="absolute left-1/2 top-1/3 size-48 rounded-full bg-white/10 blur-2xl" x={40} y={10} duration={11} />
          <div aria-hidden className="absolute inset-0 opacity-[0.12] mix-blend-overlay" style={{ backgroundImage: NOISE }} />
          <div className="relative">
            <h2 id="cta-title" className="text-[2.8rem] sm:text-7xl lg:text-8xl">
              Ready to <em className="italic font-[450] text-brand-200">move</em> again?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-brand-100">Message us and we will find you a time.</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <WhatsAppButton className="!bg-white !text-ink hover:!bg-brand-50" />
              <CallButton tone="dark">Call</CallButton>
            </div>
            <p className="mt-6 text-base text-brand-100">
              <OpenNow />
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
