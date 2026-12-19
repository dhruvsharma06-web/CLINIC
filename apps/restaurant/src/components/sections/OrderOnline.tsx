"use client";
import { restaurant } from "@/content/restaurant";
import { Section } from "@/components/ui/Section";
import { Arrow, SampleTag } from "@/components/ui/Buttons";
import { cart, useCart, cartCount } from "@/lib/cart";
import { Reveal } from "@demos/ui/Reveal";

/** Order online: the delivery apps, plus ordering direct on WhatsApp from the menu. */
export function OrderOnline() {
  const n = cartCount(useCart());
  return (
    <Section id="order" title={<>Order <span className="italic text-wine-300">in</span></>} lead="Dal Koyla travels well. So does the biryani." aside={restaurant.demo ? <SampleTag>Demo links</SampleTag> : undefined}>
      <ul className="grid gap-4 md:grid-cols-3 lg:gap-5">
        <li>
          <Reveal className="h-full">
            {n > 0 ? (
              <button type="button" onClick={() => cart.open()} className="group flex h-full min-h-56 w-full flex-col justify-between rounded-[1.5rem] bg-wine-50 p-7 text-left text-wine-950 press">
                <span>
                  <span className="block font-display text-[2.6rem] leading-none">Order direct</span>
                  <span className="mt-3 block text-lg text-wine-700">Your order is ready to send on WhatsApp. No app fees.</span>
                </span>
                <span className="mt-6 inline-flex items-center gap-2 font-bold">
                  Review order <Arrow className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </button>
            ) : (
              <a href="/menu/" className="group flex h-full min-h-56 flex-col justify-between rounded-[1.5rem] bg-wine-50 p-7 text-wine-950 press">
                <span>
                  <span className="block font-display text-[2.6rem] leading-none">Order direct</span>
                  <span className="mt-3 block text-lg text-wine-700">Build your order from the menu and send it on WhatsApp. No app fees.</span>
                </span>
                <span className="mt-6 inline-flex items-center gap-2 font-bold">
                  Start from the menu <Arrow className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </a>
            )}
          </Reveal>
        </li>
        {restaurant.orderOnline.map((o, i) => (
          <li key={o.id}>
            <Reveal delay={0.08 * (i + 1)} className="h-full">
              <a href={o.href} target="_blank" rel="noopener noreferrer" className="card lift group flex h-full min-h-56 flex-col justify-between p-7">
                <span>
                  <span className="block font-display text-[2.6rem] leading-none">{o.name}</span>
                  <span className="mt-3 block text-lg text-wine-200">{o.note}</span>
                </span>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold">
                  Open {o.name} <Arrow className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
