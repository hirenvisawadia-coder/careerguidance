"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQuiz } from "@/lib/quiz-context";
import { quizQuestions } from "@/lib/quiz";
import ProgressBar from "@/components/ProgressBar";

export default function QuizPage() {
  const router = useRouter();
  const { currentIndex, totalQuestions, isComplete, selectOption } =
    useQuiz();

  useEffect(() => {
    if (isComplete) {
      router.push("/quiz/results");
    }
  }, [isComplete, router]);

  if (isComplete) {
    return null;
  }

  const question = quizQuestions[currentIndex];

  return (
    <main className="mx-auto max-w-xl px-4 py-10">
      <ProgressBar current={currentIndex} total={totalQuestions} />
      <h1 className="mt-6 text-2xl font-semibold text-slate-900">
        {question.question}
      </h1>
      <div className="mt-6 flex flex-col gap-3">
        {question.options.map((option, index) => (
          <button
            key={option.text}
            onClick={() => selectOption(index)}
            className="rounded-lg border border-slate-300 px-4 py-3 text-left text-slate-800 hover:border-teal-500 hover:bg-teal-50"
          >
            {option.text}
          </button>
        ))}
      </div>
    </main>
  );
}
