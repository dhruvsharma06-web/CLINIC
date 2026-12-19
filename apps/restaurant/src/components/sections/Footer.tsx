import { restaurant } from "@/content/restaurant";
import { reserveHref, telHref, extAttrs } from "@/lib/links";

export function Footer() {
  const link = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";
  const a = restaurant.address;
  return (
    <footer className="overflow-hidden px-4 pb-28 pt-4 sm:px-8 sm:pb-10">
      <div className="mx-auto max-w-[90rem]">
        <p aria-hidden className="font-display text-[clamp(4rem,15.5vw,15rem)] font-medium leading-[0.85] tracking-[-0.04em] outline-text">
          Kesar <span className="italic text-wine-700">&amp;</span> Koyla
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-3xl">{restaurant.name}</p>
            <p className="mt-1 text-wine-200">
              {restaurant.meaning}. {restaurant.cuisine}, since {restaurant.since}.
            </p>
          </div>
          <address className="not-italic text-wine-100">
            {a.line}
            <br />
            {a.area}, {a.locality}, {a.city} {a.pin}
          </address>
          <ul className="flex flex-col">
            <li>
              <a className={link} href="/menu/">
                Full menu
              </a>
            </li>
            <li>
              <a className={link} href={telHref()}>
                {restaurant.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a className={link} href={reserveHref()} {...extAttrs(reserveHref())}>
                WhatsApp us
              </a>
            </li>
            <li>
              <a className={link} href={restaurant.social.instagram} target="_blank" rel="noopener noreferrer">
                Instagram {restaurant.social.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-wine-900 pt-6 text-wine-300 sm:flex-row sm:justify-between">
          {restaurant.demo && <p>Demo site: a fictional restaurant. Prices, people, stats and reviews are sample data.</p>}
          <p>{restaurant.site.credit}</p>
        </div>
      </div>
    </footer>
  );
}
