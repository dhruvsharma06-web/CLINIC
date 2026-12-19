import { Reveal } from "@demos/ui/Reveal";
import { cafe } from "@/content/cafe";

const ico = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Icon({ k }: { k: "wifi" | "laptop" | "tree" | "bike" }) {
  return (
    <svg viewBox="0 0 24 24" className="size-7" aria-hidden {...ico}>
      {k === "wifi" && <path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01" />}
      {k === "laptop" && <path d="M4 5h16v11H4zM2 20h20" />}
      {k === "tree" && <path d="M12 22v-6M12 3 5 13h14zM12 8l-5 8h10z" />}
      {k === "bike" && <path d="M5 18a3 3 0 1 0 0-.01M19 18a3 3 0 1 0 0-.01M5 18l4-8h6l4 8M9 10l-1-3H6" />}
    </svg>
  );
}

export function Story() {
  const f = cafe.facts;
  const yes = [
    f.wifi && { k: "wifi" as const, t: "Free Wi-Fi" },
    f.laptopFriendly && { k: "laptop" as const, t: "Laptop friendly" },
    f.outdoor && { k: "tree" as const, t: "Outdoor seats" },
  ].filter(Boolean) as { k: "wifi" | "laptop" | "tree"; t: string }[];

  return (
    <section id="story" aria-labelledby="story-h" className="bg-bean-100 px-5 py-20 text-bean-950 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <Reveal className="relative">
          <div className="aspect-[4/3] -rotate-2 overflow-hidden rounded-[1.75rem] bg-bean-300 shadow-block ring-4 ring-bean-950">
            <img
              src={cafe.photos.barista.src}
              width={cafe.photos.barista.w}
              height={cafe.photos.barista.h}
              alt={cafe.photos.barista.alt}
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 right-3 rotate-3 rounded-[1.75rem] bg-bean-950 px-6 py-4 text-bean-50 shadow-block">
            <p className="text-base">Open since</p>
            <p className="mt-1 font-display text-4xl leading-none">{cafe.since}</p>
          </div>
        </Reveal>

        <div>
          <h2 id="story-h" className="text-4xl sm:text-5xl">Meet {cafe.owner}</h2>
          <div className="mt-5 space-y-3 text-lg leading-snug text-bean-900">
            {cafe.story.lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3">
            <li className="col-span-2 flex items-center gap-4 rounded-[1.75rem] bg-bean-950 p-5 text-bean-50 shadow-block">
              <span className="font-display text-6xl leading-none">{f.seats}</span>
              <span className="text-lg leading-tight">seats across<br />{f.tables} tables</span>
            </li>
            {yes.map((y) => (
              <li key={y.k} className="flex min-h-24 items-center gap-3 rounded-[1.75rem] bg-bean-300 p-4 font-semibold shadow-block">
                <Icon k={y.k} />
                {y.t}
              </li>
            ))}
            <li className="flex min-h-24 items-center gap-3 rounded-[1.75rem] bg-bean-200 p-4 font-semibold shadow-block">
              <Icon k="bike" />
              Parking: {f.parking}
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
