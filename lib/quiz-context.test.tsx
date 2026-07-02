import { describe, it, expect, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { QuizProvider, useQuiz } from "./quiz-context";
import { quizQuestions } from "./quiz";

afterEach(() => cleanup());

function TestHarness() {
  const { currentIndex, isComplete, selectOption } = useQuiz();
  return (
    <div>
      <span data-testid="index">{currentIndex}</span>
      <span data-testid="complete">{String(isComplete)}</span>
      <button onClick={() => selectOption(0)}>answer</button>
    </div>
  );
}

describe("QuizProvider", () => {
  it("advances currentIndex on each selectOption call", () => {
    render(
      <QuizProvider>
        <TestHarness />
      </QuizProvider>
    );
    expect(screen.getByTestId("index").textContent).toBe("0");
    fireEvent.click(screen.getByText("answer"));
    expect(screen.getByTestId("index").textContent).toBe("1");
  });

  it("marks isComplete true only after answering every question", () => {
    render(
      <QuizProvider>
        <TestHarness />
      </QuizProvider>
    );
    const button = screen.getByText("answer");
    for (let i = 0; i < quizQuestions.length - 1; i++) {
      fireEvent.click(button);
    }
    expect(screen.getByTestId("complete").textContent).toBe("false");
    fireEvent.click(button);
    expect(screen.getByTestId("complete").textContent).toBe("true");
  });
});
