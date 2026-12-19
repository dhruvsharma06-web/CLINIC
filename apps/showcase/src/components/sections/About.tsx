import Image from "next/image";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { T } from "@/components/ui/Ph";
import { WhatsAppButton } from "@/components/ui/Buttons";
import { whatsappHref, extAttrs } from "@/lib/links";
import { Reveal } from "@demos/ui/Reveal";

export function About() {
  const { about, contact, reach } = site;
  const socials = [
    { label: "Email", href: `mailto:${contact.email}` },
    { label: "LinkedIn", href: contact.linkedin },
    { label: "GitHub", href: contact.github },
    { label: `Instagram ${contact.instagramHandle}`, href: contact.instagram },
  ];
  return (
    <Section id="about" title="Hi, I'm Dhruv" lead={about.line}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_1fr]">
        <Reveal>
          <div className="glass rounded-[2rem] p-3">
            {about.photo ? (
              <Image src={about.photo} alt="Dhruv Sharma" width={800} height={800} className="aspect-square w-full rounded-3xl object-cover" />
            ) : (
              <div className="relative grid aspect-square w-full place-items-center rounded-3xl bg-v-950">
                <span className="font-display text-[8rem] font-extrabold leading-none text-v-200" aria-hidden>DS</span>
                <span className="sr-only">Photo of Dhruv Sharma</span>
                <span className="ph absolute bottom-4 left-4 text-sm">[ADD PHOTO]</span>
              </div>
            )}
          </div>
        </Reveal>
        <div className="flex flex-col gap-6">
          <ul className="grid grid-cols-2 gap-4">
            {about.facts.map((f, i) => (
              <Reveal as="li" key={f.label} delay={i * 0.06} className="h-full">
                <div className="glass flex h-full min-h-32 flex-col justify-end rounded-3xl p-5">
                  <p className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{f.value}</p>
                  <p className="mt-1 text-base text-v-800">{f.label}</p>
                </div>
              </Reveal>
            ))}
          </ul>

          <div>
            <h3 className="text-2xl">Experience</h3>
            <ul className="mt-4 grid gap-3">
              {about.experience.map((e, i) => (
                <Reveal as="li" key={e.org} delay={i * 0.06}>
                  <div className="glass rounded-3xl p-5">
                    <p className="text-lg font-semibold">
                      {e.role} <span className="text-v-700">·</span> {e.org}
                    </p>
                    <p className="mt-1 text-base text-v-800"><T v={e.line} /></p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal>
            <div className="glass-dark rounded-[2rem] p-6 text-white sm:p-8">
              <h3 className="text-2xl">Your launch gets seen</h3>
              <p className="mt-2 max-w-xl text-base text-v-200">After your site goes live, I share it with my own audience for free.</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                {reach.map((r) => (
                  <li key={r.id} className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                    <p className="font-display text-3xl font-extrabold">{r.value}</p>
                    <p className="text-base text-v-200">{r.label}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="flex flex-wrap items-center gap-3">
            <WhatsAppButton href={whatsappHref()}>Message me on WhatsApp</WhatsAppButton>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                {...extAttrs(s.href)}
                className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-5 font-semibold text-v-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-v-700"
              >
                {s.label}
                <span className="sr-only"> (new tab)</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
