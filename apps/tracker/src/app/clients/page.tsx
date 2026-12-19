import type { Metadata } from "next";
import { Suspense } from "react";
import { ClientList } from "@/components/clients/ClientList";
import { LoadingPage } from "@/components/ui/bits";

export const metadata: Metadata = { title: "Clients" };

export default function ClientsPage() {
  return (
    <Suspense fallback={<LoadingPage />}>
      <ClientList />
    </Suspense>
  );
}
