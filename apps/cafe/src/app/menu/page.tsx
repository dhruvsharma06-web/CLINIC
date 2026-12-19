import type { Metadata } from "next";
import { cafe } from "@/content/cafe";
import { MenuBoard } from "@/components/menu/MenuBoard";
import { TablePill } from "@/components/menu/TablePill";

export const metadata: Metadata = { title: "Menu" };

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-bean-200 px-5 pb-40 pt-24 text-bean-950">
      <div className="mx-auto w-full max-w-2xl">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="wordmark text-4xl sm:text-5xl">{cafe.name}</h1>
          <TablePill />
        </div>
        <p className="mt-3 text-lg">Add items, then send the order on WhatsApp. Your table number is added for you.</p>
        <div className="mt-6">
          <MenuBoard compact />
        </div>
      </div>
    </div>
  );
}
