import { salon } from "@/content/salon";
import { bookHref, telHref, instagramHref, extAttrs } from "@/lib/links";
import { Wordmark } from "@/components/chrome/TopBar";

export function Footer() {
  const link = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";
  const a = salon.address;
  return (
    <footer className="overflow-hidden bg-blush-950 px-4 pb-32 pt-16 text-blush-100 sm:px-8 sm:pb-12">
      <div className="mx-auto max-w-7xl">
        <p aria-hidden className="whitespace-nowrap text-[clamp(3.4rem,13.5vw,12rem)] leading-[0.9] text-blush-50">
          <Wordmark />
        </p>
        <div className="mt-12 grid gap-8 border-t border-blush-800 pt-10 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl text-blush-50">{salon.kind}</p>
            <p className="mt-2 text-blush-300">{salon.tagline}</p>
          </div>
          <address className="not-italic text-blush-200">
            {a.line}
            <br />
            {a.locality}, {a.city} {a.pin}
          </address>
          <ul className="flex flex-col">
            <li>
              <a className={link} href={bookHref()} {...extAttrs(bookHref())}>
                WhatsApp us
              </a>
            </li>
            <li>
              <a className={link} href={telHref()}>
                {salon.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a className={link} href={instagramHref()} target="_blank" rel="noopener noreferrer">
                Instagram {salon.social.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
        <div className="mt-10 flex flex-col gap-2 text-blush-300 sm:flex-row sm:justify-between">
          {salon.demo && <p>Demo site: a fictional salon. Prices, people, reviews and looks are sample content.</p>}
          <p>{salon.site.credit}</p>
        </div>
      </div>
    </footer>
  );
}
