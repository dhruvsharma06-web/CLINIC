import type { Metadata } from "next";
import { Suspense } from "react";
import { Receipt } from "@/components/receipt/Receipt";
import { LoadingPage } from "@/components/ui/bits";

export const metadata: Metadata = { title: "Receipt" };

export default function ReceiptPage() {
  return (
    <Suspense fallback={<LoadingPage />}>
      <Receipt />
    </Suspense>
  );
}
