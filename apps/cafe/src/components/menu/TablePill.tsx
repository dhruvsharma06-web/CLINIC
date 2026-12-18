"use client";

import { useTable } from "@/lib/table";

export function TablePill() {
  const t = useTable();
  if (!t) return null;
  return <span className="rounded-full bg-bean-950 px-4 py-1.5 text-base font-semibold text-bean-50">Table {t}</span>;
}
