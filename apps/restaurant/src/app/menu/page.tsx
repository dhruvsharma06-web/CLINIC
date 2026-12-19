import type { Metadata } from "next";
import { MenuSection } from "@/components/sections/MenuSection";
import { OrderOnline } from "@/components/sections/OrderOnline";
import { ReserveButton } from "@/components/ui/Buttons";

export const metadata: Metadata = { title: "Menu | Kesar & Koyla", description: "The full menu: tandoor, grill, curries and desserts. Add dishes and send your order on WhatsApp." };

export default function MenuPage() {
  return (
    <>
      <MenuSection />
      <OrderOnline />
      <section aria-label="Reserve a table" className="px-4 pb-32 sm:px-8">
        <div className="card mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 p-7 sm:p-10">
          <p className="font-display text-[clamp(2rem,4vw,3.2rem)] leading-none">
            Hungry for <span className="italic text-wine-300">the fire?</span>
          </p>
          <ReserveButton />
        </div>
      </section>
    </>
  );
}
