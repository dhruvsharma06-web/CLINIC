import Link from "next/link";
import { gym } from "@/content/gym";
import { trialHref, telHref, extAttrs } from "@/lib/links";

export function Footer() {
  const link = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";
  return (
    <footer className="border-t border-em-800 px-4 pb-28 pt-12 sm:px-8 sm:pb-10">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        <div>
          <p className="font-display text-5xl font-black uppercase leading-none">{gym.name}</p>
          <p className="mt-2 text-em-200">{gym.tagline}</p>
        </div>
        <address className="not-italic text-em-100">
          {gym.address.line}<br />{gym.address.locality}, {gym.address.city} {gym.address.pin}
        </address>
        <ul className="flex flex-col">
          <li><Link className={link} href="/plans/">Plans &amp; timetable</Link></li>
          <li><a className={link} href={telHref()}>{gym.contact.phoneDisplay}</a></li>
          <li><a className={link} href={trialHref()} {...extAttrs(trialHref())}>WhatsApp us</a></li>
          <li><a className={link} href={gym.social.instagram} target="_blank" rel="noopener noreferrer">Instagram {gym.social.instagramHandle}</a></li>
        </ul>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-2 text-em-200">
        {gym.demo && <p>Demo site: a fictional gym. Prices, numbers and results are sample data.</p>}
        <p>{gym.site.credit}</p>
      </div>
    </footer>
  );
}
