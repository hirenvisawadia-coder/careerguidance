import { careers } from "@/lib/careers";
import CareerCard from "@/components/CareerCard";

export default function CareersPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold text-slate-900">
        Explore legal careers
      </h1>
      <p className="mt-3 text-slate-600">
        Browse different paths in law to see what day-to-day work, required
        steps, and trade-offs look like.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {careers.map((career) => (
          <CareerCard key={career.slug} career={career} />
        ))}
      </div>
    </main>
  );
}
