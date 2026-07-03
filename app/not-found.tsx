import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-3xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-3 text-slate-600">
        We couldn&apos;t find what you were looking for.
      </p>
      <Link href="/" className="mt-6 inline-block text-teal-600 hover:underline">
        Back to home
      </Link>
    </main>
  );
}
