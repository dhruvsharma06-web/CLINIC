import type { Metadata } from "next";
import { Ledger } from "@/components/payments/Ledger";

export const metadata: Metadata = { title: "Payments" };

export default function PaymentsPage() {
  return <Ledger />;
}
