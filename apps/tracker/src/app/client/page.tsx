import type { Metadata } from "next";
import { Suspense } from "react";
import { ClientDetail } from "@/components/clients/ClientDetail";
import { LoadingPage } from "@/components/ui/bits";

export const metadata: Metadata = { title: "Client" };

/** Static export has no dynamic segments, so the client id travels as ?id=. */
export default function ClientPage() {
  return (
    <Suspense fallback={<LoadingPage />}>
      <ClientDetail />
    </Suspense>
  );
}
