"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  ReactNode,
} from "react";
import { Traits } from "./types";
import { quizQuestions } from "./quiz";

type QuizContextValue = {
  answers: Traits[];
  currentIndex: number;
  totalQuestions: number;
  isComplete: boolean;
  selectOption: (optionIndex: number) => void;
  reset: () => void;
};

const QuizContext = createContext<QuizContextValue | null>(null);

export function QuizProvider({ children }: { children: ReactNode }) {
  const [answers, setAnswers] = useState<Traits[]>([]);

  const currentIndex = answers.length;
  const totalQuestions = quizQuestions.length;
  const isComplete = currentIndex >= totalQuestions;

  function selectOption(optionIndex: number) {
    if (isComplete) return;
    const question = quizQuestions[currentIndex];
    const option = question.options[optionIndex];
    setAnswers((prev) => [...prev, option.traitWeights]);
  }

  function reset() {
    setAnswers([]);
  }

  const value = useMemo(
    () => ({
      answers,
      currentIndex,
      totalQuestions,
      isComplete,
      selectOption,
      reset,
    }),
    [answers, currentIndex, totalQuestions, isComplete]
  );

  return (
    <QuizContext.Provider value={value}>{children}</QuizContext.Provider>
  );
}

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) {
    throw new Error("useQuiz must be used within a QuizProvider");
  }
  return ctx;
}
