import { cafe } from "@/content/cafe";
import { extAttrs, telHref, whatsappHref } from "@/lib/links";

export function Footer() {
  const a = cafe.address;
  const links = [
    { t: "Instagram", h: cafe.social.instagram },
    { t: "Zomato", h: cafe.social.zomato },
    { t: "Swiggy", h: cafe.social.swiggy },
    { t: "Google", h: cafe.social.google },
  ];
  const link = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";
  return (
    <footer className="bg-bean-950 px-5 pb-28 pt-14 text-bean-100 md:pb-10">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl text-bean-50">{cafe.name}</p>
          <p className="mt-2 text-base">{cafe.tagline}</p>
          <p className="mt-3 text-base">{a.line}, {a.locality}, {a.city} {a.pin}</p>
        </div>
        <div className="flex flex-col">
          <a className={link} href={telHref()}>{cafe.contact.phoneDisplay}</a>
          <a className={link} href={whatsappHref()} {...extAttrs(whatsappHref())}>WhatsApp us</a>
          <a className={link} href={`mailto:${cafe.contact.email}`}>{cafe.contact.email}</a>
        </div>
        <ul className="flex flex-wrap gap-x-5">
          {links.map((l) => (
            <li key={l.t}>
              <a className={link} href={l.h} {...extAttrs(l.h)}>{l.t}</a>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-white/15 pt-6 text-sm text-bean-300">
        {cafe.demo && <p>Demo site: a fictional café. Menu, prices and reviews are samples.</p>}
        <p className="mt-1">{cafe.site.credit}</p>
      </div>
    </footer>
  );
}
