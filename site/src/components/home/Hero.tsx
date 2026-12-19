import Link from "next/link";
import { clinic } from "@/content/clinic";
import { Icon } from "@/components/ui/Icon";
import { T } from "@/components/ui/Ph";
import { WhatsAppButton } from "@/components/ui/Buttons";
import { Mannequin3D } from "@/components/three/Mannequin3D";
import { OpenNow } from "./OpenNow";

/** Headline words rise on first paint (CSS); the italic accent line is the teal word. */
function Headline() {
  const lines: { words: string[]; accent?: boolean }[] = [
    { words: ["Move", "without"] },
    { words: ["pain", "again."], accent: true },
  ];
  let i = 0;
  return (
    <h1 className="text-[3.4rem] leading-[0.98] text-ink sm:text-7xl lg:text-[6.4rem]">
      {lines.map((l, li) => (
        <span key={li} className={`block ${l.accent ? "accent-word" : ""}`}>
          {l.words.map((w, wi) => {
            const d = 0.08 + i++ * 0.09;
            return (
              <span key={wi}>
                <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
                  <span className="hw inline-block" style={{ animationDelay: `${d}s` }}>
                    {w}
                  </span>
                </span>
                {wi < l.words.length - 1 ? " " : ""}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}

export function Hero() {
  const { stats, doctor } = clinic;
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6 xl:col-span-6">
          <p className="eyebrow rise mb-6" style={{ animationDelay: "0.05s" }}>
            Physiotherapy · <T v={clinic.locality} />
          </p>
          <Headline />
          <p className="rise mt-7 max-w-xl text-lg text-ink-soft sm:text-xl" style={{ animationDelay: "0.25s" }}>
            One-to-one physio for back, neck, knee, shoulder and sports injuries. Book in a minute on WhatsApp.
          </p>
          <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.35s" }}>
            <WhatsAppButton />
            <Link
              href="#explore"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-[0.95rem] font-semibold text-ink shadow-[var(--shadow-float)] ring-1 ring-line transition-transform duration-300 hover:-translate-y-0.5"
            >
              Where does it hurt?
              <span aria-hidden>↓</span>
            </Link>
          </div>

          <dl className="rise mt-12 grid max-w-xl grid-cols-3 gap-3" style={{ animationDelay: "0.45s" }}>
            {[
              { k: "Google rating", v: stats.googleRating != null ? `${stats.googleRating}★` : null, s: stats.googleReviewCount != null ? `${stats.googleReviewCount} reviews` : "" },
              { k: "Experience", v: stats.yearsExperience != null ? `${stats.yearsExperience} yrs` : null, s: stats.sinceYear ? `since ${stats.sinceYear}` : "" },
              { k: "Home visits", v: clinic.homeVisits.offered ? `${clinic.homeVisits.areas.length} areas` : "—", s: "Mon – Sat" },
            ].map((x) => (
              <div key={x.k} className="flex h-full min-w-0 flex-col rounded-2xl border border-line bg-white/60 p-3 sm:p-4">
                <dt className="whitespace-nowrap text-sm text-ink-mute">{x.k}</dt>
                <dd className="mt-1 whitespace-nowrap font-serif text-2xl text-ink sm:text-4xl">{x.v ?? <T v={null} />}</dd>
                <dd className="whitespace-nowrap text-sm text-ink-mute">{x.s}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-6 xl:col-span-6">
          <Mannequin3D mode="hero" area={null} className="mx-auto h-[26rem] w-full max-w-xl sm:h-[34rem] lg:h-[44rem]" />

          {/* Floating glass chips */}
          <div className="glass rise absolute left-0 top-10 hidden rounded-2xl px-4 py-3 shadow-[var(--shadow-lift)] sm:block" style={{ animationDelay: "0.6s" }}>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-700">Your physio</p>
            <p className="mt-0.5 font-serif text-lg text-ink">
              <T v={doctor.name} />
            </p>
            <p className="text-sm text-ink-mute">
              <T v={doctor.degrees} />
            </p>
          </div>
          <div className="glass rise absolute bottom-24 right-0 rounded-2xl px-4 py-3 text-sm font-semibold text-ink shadow-[var(--shadow-lift)]" style={{ animationDelay: "0.75s" }}>
            <OpenNow />
          </div>
          <div className="glass rise absolute bottom-6 left-2 hidden items-center gap-2 rounded-full px-4 py-2 text-sm text-ink-soft shadow-[var(--shadow-lift)] sm:flex" style={{ animationDelay: "0.9s" }}>
            <Icon name="activity" className="size-4 text-brand-700" />
            Interactive 3D · explore it below
          </div>
        </div>
      </div>
    </section>
  );
}
