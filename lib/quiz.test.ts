import { describe, it, expect } from "vitest";
import { quizQuestions } from "./quiz";

describe("quiz data", () => {
  it("has between 8 and 12 questions", () => {
    expect(quizQuestions.length).toBeGreaterThanOrEqual(8);
    expect(quizQuestions.length).toBeLessThanOrEqual(12);
  });

  it("gives every question at least two options", () => {
    for (const q of quizQuestions) {
      expect(q.options.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("gives every option at least one non-zero trait weight", () => {
    for (const q of quizQuestions) {
      for (const option of q.options) {
        const total = Object.values(option.traitWeights).reduce(
          (sum, v) => sum + (v ?? 0),
          0
        );
        expect(total).toBeGreaterThan(0);
      }
    }
  });
});
