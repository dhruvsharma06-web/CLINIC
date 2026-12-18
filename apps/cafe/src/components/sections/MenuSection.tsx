import Link from "next/link";
import { MenuBoard } from "@/components/menu/MenuBoard";

export function MenuSection() {
  return (
    <section id="menu" className="bg-bean-300 py-16 text-bean-950 sm:py-24" aria-labelledby="menu-h">
      <div className="mx-auto w-full max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="menu-h" className="text-4xl sm:text-6xl">The full menu</h2>
          <Link href="/menu/" className="inline-flex min-h-11 items-center text-base font-semibold underline decoration-2 underline-offset-4">
            Open the table menu
          </Link>
        </div>
        <div className="mt-8">
          <MenuBoard />
        </div>
      </div>
    </section>
  );
}
