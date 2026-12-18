import Image from "next/image";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { WhatsAppButton } from "@/components/ui/Buttons";
import { whatsappHref, extAttrs } from "@/lib/links";
import { Reveal } from "@demos/ui/Reveal";

export function About() {
  const { about, contact } = site;
  return (
    <Section id="about" title="Hi, I'm Dhruv" lead={about.line}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_1fr]">
        <Reveal>
          {about.photo ? (
            <Image src={about.photo} alt="Dhruv Sharma" width={640} height={800} className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-card" />
          ) : (
            <div className="relative grid aspect-[4/5] w-full place-items-center rounded-[2rem] bg-v-950 shadow-card">
              <span className="font-display text-[8rem] font-extrabold leading-none text-v-200" aria-hidden>DS</span>
              <span className="sr-only">Photo of Dhruv Sharma</span>
              <span className="ph absolute bottom-4 left-4 text-sm">[ADD PHOTO]</span>
            </div>
          )}
        </Reveal>
        <div className="flex flex-col gap-6">
          <ul className="grid flex-1 grid-cols-2 gap-4">
            {about.facts.map((f, i) => (
              <Reveal as="li" key={f.label} delay={i * 0.06} className="h-full">
                <div className={`flex h-full min-h-36 flex-col justify-end rounded-[2rem] p-6 shadow-card ${i % 3 === 0 ? "bg-v-100" : i === 1 ? "bg-v-950 text-white" : "bg-white ring-1 ring-v-100"}`}>
                  <p className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">{f.value}</p>
                  <p className={`mt-1 text-base ${i === 1 ? "text-v-200" : "text-v-800"}`}>{f.label}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-4">
            <WhatsAppButton href={whatsappHref()}>Message me on WhatsApp</WhatsAppButton>
            <a href={contact.instagram} {...extAttrs(contact.instagram)} className="inline-flex min-h-14 items-center rounded-full px-5 text-lg font-semibold text-v-800 underline decoration-2 underline-offset-4">
              Instagram {contact.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
