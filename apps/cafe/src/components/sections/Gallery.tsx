import { Reveal } from "@demos/ui/Reveal";
import { Scene, type SceneKind } from "./parts/Scene";

const tiles: { kind: SceneKind; label: string; span: string }[] = [
  { kind: "counter", label: "The coffee counter with pendant lamps", span: "sm:col-span-2 sm:row-span-2" },
  { kind: "window", label: "Window seats looking onto the street", span: "" },
  { kind: "latte", label: "Latte art close-up", span: "" },
  { kind: "beans", label: "Roasted coffee beans", span: "" },
  { kind: "lights", label: "Evening string lights over the seating", span: "" },
  { kind: "pastry", label: "The pastry case", span: "sm:col-span-2" },
];

export function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-h" className="bg-bean-900 px-5 py-20 text-bean-50 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="gallery-h" className="text-4xl sm:text-5xl">Inside the mohalla</h2>
        <ul className="mt-10 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:grid-cols-4 sm:gap-4">
          {tiles.map((t, i) => (
            <li key={t.kind} className={`${t.span} ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
              <Reveal className="size-full">
                <div className="size-full overflow-hidden rounded-[1.75rem] bg-bean-800 shadow-block transition-transform duration-300 hover:-rotate-1 hover:scale-[1.02]">
                  <Scene kind={t.kind} label={t.label} />
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-base text-bean-300">Illustrations shown until the café&apos;s photos arrive.</p>
      </div>
    </section>
  );
}
