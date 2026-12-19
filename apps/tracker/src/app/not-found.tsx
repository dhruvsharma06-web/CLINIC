import Link from "next/link";

export default function NotFound() {
  return (
    <div className="card px-6 py-14 text-center">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-ink-600">This address doesn&apos;t exist in Ledger.</p>
      <Link href="/" className="btn btn-dark mt-6">Back to overview</Link>
    </div>
  );
}
