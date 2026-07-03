import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="text-4xl font-bold text-slate-900">
        Thinking about becoming a lawyer?
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        Take a short quiz to find out which kind of legal career could be a
        good fit for you, or browse career paths directly.
      </p>
      <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <Link
          href="/quiz"
          className="rounded-lg bg-teal-600 px-6 py-3 font-semibold text-white hover:bg-teal-700"
        >
          Take the quiz
        </Link>
        <Link
          href="/careers"
          className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
        >
          Browse careers
        </Link>
      </div>
    </main>
  );
}
