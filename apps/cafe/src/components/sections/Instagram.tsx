import { cafe } from "@/content/cafe";
import { extAttrs } from "@/lib/links";
import { Scene, type SceneKind } from "./parts/Scene";

const kinds: SceneKind[] = ["latte", "pastry", "beans", "lights", "window", "counter"];

export function Instagram() {
  const row = (suffix: string) =>
    kinds.map((k) => (
      <li key={k + suffix} className="mr-3 size-40 shrink-0 overflow-hidden rounded-[1.75rem] shadow-block sm:size-48">
        <a href={cafe.social.instagram} {...extAttrs(cafe.social.instagram)} tabIndex={suffix ? -1 : undefined} aria-hidden={suffix ? true : undefined} className="block size-full">
          <Scene kind={k} label={`Sample post: ${k} illustration`} />
        </a>
      </li>
    ));
  return (
    <section id="instagram" aria-labelledby="ig-h" className="overflow-hidden bg-bean-300 py-16 text-bean-950 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-5">
        <h2 id="ig-h" className="text-4xl sm:text-5xl">Follow {cafe.social.instagramHandle}</h2>
        <a href={cafe.social.instagram} {...extAttrs(cafe.social.instagram)} className="inline-flex min-h-11 items-center rounded-full bg-bean-950 px-6 font-semibold text-bean-50 transition-transform active:scale-[.97]">
          Follow on Instagram
        </a>
      </div>
      <div className="marquee mt-8">
        <ul className="marquee-track">
          {row("")}
          {row("-dup")}
        </ul>
      </div>
    </section>
  );
}
