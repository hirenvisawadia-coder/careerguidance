import { CareerProfile, Traits, TRAIT_KEYS } from "./types";

export type ScoredCareer = {
  career: CareerProfile;
  score: number;
};

export type QuizResult = {
  topMatches: CareerProfile[];
  runnersUp: CareerProfile[];
};

export function scoreAnswers(selectedWeights: Traits[]): Traits {
  const totals: Traits = {};
  for (const weights of selectedWeights) {
    for (const key of TRAIT_KEYS) {
      const value = weights[key];
      if (value) {
        totals[key] = (totals[key] ?? 0) + value;
      }
    }
  }
  return totals;
}

function dotProduct(a: Traits, b: Traits): number {
  let sum = 0;
  for (const key of TRAIT_KEYS) {
    sum += (a[key] ?? 0) * (b[key] ?? 0);
  }
  return sum;
}

export function rankCareers(
  totals: Traits,
  careers: CareerProfile[]
): ScoredCareer[] {
  return [...careers]
    .map((career) => ({ career, score: dotProduct(totals, career.traits) }))
    .sort((a, b) => b.score - a.score);
}

export function getQuizResult(ranked: ScoredCareer[]): QuizResult {
  if (ranked.length === 0) {
    return { topMatches: [], runnersUp: [] };
  }
  const topScore = ranked[0].score;
  const topMatches = ranked
    .filter((r) => r.score === topScore)
    .map((r) => r.career);
  const runnersUp = ranked
    .filter((r) => r.score !== topScore)
    .slice(0, 2)
    .map((r) => r.career);
  return { topMatches, runnersUp };
}
