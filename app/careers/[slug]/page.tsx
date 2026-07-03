import { notFound } from "next/navigation";
import { careers } from "@/lib/careers";

export function generateStaticParams() {
  return careers.map((career) => ({ slug: career.slug }));
}

export default function CareerProfilePage({
  params,
}: {
  params: { slug: string };
}) {
  const career = careers.find((c) => c.slug === params.slug);

  if (!career) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold text-slate-900">{career.title}</h1>
      <p className="mt-3 text-lg text-slate-600">{career.summary}</p>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-slate-800">Day-to-day</h2>
        <ul className="mt-3 list-disc pl-5 text-slate-700">
          {career.dayToDay.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-slate-800">
          Path to get there
        </h2>
        <ol className="mt-3 list-decimal pl-5 text-slate-700">
          {career.pathToGetThere.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      <section className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold text-slate-800">Pros</h2>
          <ul className="mt-3 list-disc pl-5 text-slate-700">
            {career.prosCons.pros.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-800">Cons</h2>
          <ul className="mt-3 list-disc pl-5 text-slate-700">
            {career.prosCons.cons.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-slate-800">
          Typical salary
        </h2>
        <p className="mt-3 text-slate-700">{career.salaryRange}</p>
      </section>
    </main>
  );
}
