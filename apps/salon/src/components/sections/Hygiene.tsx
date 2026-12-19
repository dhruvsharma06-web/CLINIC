import { salon } from "@/content/salon";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@demos/ui/Reveal";

const ICONS: Record<string, React.ReactNode> = {
  steril: (
    <>
      <rect x="4" y="9" width="24" height="17" rx="3" />
      <path d="M8 9V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2M10 15c2-2 4 2 6 0s4 2 6 0M10 20c2-2 4 2 6 0s4 2 6 0" />
    </>
  ),
  single: (
    <>
      <rect x="13" y="3" width="6" height="26" rx="3" transform="rotate(30 16 16)" />
      <path d="M12 9l3 1.7M10.5 12l3 1.7M9 15l3 1.7" />
      <path d="M25 22l3 3M28 22l-3 3" />
    </>
  ),
  patch: (
    <>
      <path d="M11 4h10M13 4v7l-6 12a3 3 0 0 0 2.7 4.3h12.6A3 3 0 0 0 25 23l-6-12V4" />
      <path d="M10 19h12" />
      <circle cx="14" cy="23" r="1" />
      <circle cx="18.5" cy="22" r="1" />
    </>
  ),
  linen: (
    <>
      <path d="M5 9h22v5H5zM7 14v12h18V14" />
      <path d="M11 9V6h10v3M11 19h10M11 22h6" />
    </>
  ),
  products: (
    <>
      <path d="M12 3h8v4h-8zM10 7h12l1 3v17a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V10z" />
      <path d="M16 14c-2 3-3 4.5-3 6a3 3 0 0 0 6 0c0-1.5-1-3-3-6Z" />
    </>
  ),
  consult: (
    <>
      <path d="M6 6h20v15H14l-6 5v-5H6z" />
      <path d="M11 12h10M11 16h6" />
    </>
  ),
};

export function Hygiene() {
  return (
    <Section id="care" tone="bg-blush-100/60" lines={["Clean hands,", <em key="e">kind products</em>]} lead="The quiet details you should not have to ask about.">
      <div className="grid gap-4 lg:grid-cols-[.9fr_1.1fr] lg:gap-5">
        <Reveal className="wipe h-full">
          <div className="sweep relative h-full min-h-[22rem] overflow-hidden rounded-[1.75rem] bg-blush-200">
            <div className="wipe-in absolute inset-0">
              <img src="/media/hygiene.webp" alt="A stylist works through a client's freshly washed hair by a bright window" width={1080} height={720} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
            </div>
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-blush-950/70 to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 font-display text-[clamp(2rem,4vw,2.75rem)] leading-[1.02] text-white">
              Fresh tools,
              <br />
              <em>every single client.</em>
            </p>
          </div>
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2">
          {salon.hygiene.map((h, i) => (
            <Reveal as="li" key={h.id} delay={(i % 2) * 0.08}>
              <div className="card flex h-full gap-4 p-5 sm:flex-col sm:p-6">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-blush-100 text-blush-800">
                  <svg viewBox="0 0 32 32" className="size-7" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {ICONS[h.icon]}
                  </svg>
                </span>
                <div>
                  <h3 className="text-[1.65rem] leading-tight">{h.title}</h3>
                  <p className="mt-1.5 text-blush-800">{h.line}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
