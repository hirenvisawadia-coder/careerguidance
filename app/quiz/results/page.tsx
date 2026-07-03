"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQuiz } from "@/lib/quiz-context";
import { careers } from "@/lib/careers";
import { scoreAnswers, rankCareers, getQuizResult } from "@/lib/scoring";
import CareerCard from "@/components/CareerCard";

export default function QuizResultsPage() {
  const router = useRouter();
  const { answers, isComplete, reset } = useQuiz();

  useEffect(() => {
    if (!isComplete) {
      router.replace("/quiz");
    }
  }, [isComplete, router]);

  if (!isComplete) {
    return null;
  }

  const totals = scoreAnswers(answers);
  const ranked = rankCareers(totals, careers);
  const { topMatches, runnersUp } = getQuizResult(ranked);

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-slate-900">
        {topMatches.length > 1 ? "Your top matches" : "Your top match"}
      </h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {topMatches.map((career) => (
          <CareerCard key={career.slug} career={career} highlight />
        ))}
      </div>
      {runnersUp.length > 0 && (
        <>
          <h2 className="mt-10 text-lg font-semibold text-slate-700">
            You might also like
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {runnersUp.map((career) => (
              <CareerCard key={career.slug} career={career} />
            ))}
          </div>
        </>
      )}
      <button
        onClick={() => {
          reset();
          router.push("/quiz");
        }}
        className="mt-10 rounded-lg border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50"
      >
        Retake the quiz
      </button>
    </main>
  );
}
