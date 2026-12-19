import { WhatsAppButton, CallButton } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { OpenNow } from "./OpenNow";
import { Float } from "./parts/Float";

export function CtaBand() {
  return (
    <section id="book" aria-labelledby="cta-title" className="px-4 pb-16 pt-6 sm:px-6 sm:pb-24">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-600 via-brand-800 to-ink px-6 py-16 text-center text-white sm:px-12 sm:py-24">
          <Float className="absolute -left-20 -top-24 size-96 rounded-full bg-[radial-gradient(closest-side,var(--color-brand-300),transparent)] opacity-[.40]" />
          <Float className="absolute -bottom-32 -right-16 size-[28rem] rounded-full bg-[radial-gradient(closest-side,var(--color-brand-400),transparent)] opacity-[.30]" x={-30} y={-20} duration={9} />
          <Float className="absolute left-1/2 top-1/3 size-48 rounded-full bg-[radial-gradient(closest-side,var(--color-white),transparent)] opacity-[.10]" x={40} y={10} duration={11} />
          <div aria-hidden className="absolute inset-0 bg-[url(/fx/grain.png)] bg-[length:128px] opacity-30" />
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
