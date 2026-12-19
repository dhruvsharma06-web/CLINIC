import type { Metadata } from "next";
import { Renewals } from "@/components/renewals/Renewals";

export const metadata: Metadata = { title: "Renewals" };

export default function RenewalsPage() {
  return <Renewals />;
}
