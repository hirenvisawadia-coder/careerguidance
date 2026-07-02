import { describe, it, expect } from "vitest";
import { scoreAnswers, rankCareers, getQuizResult } from "./scoring";
import { CareerProfile, Traits } from "./types";

const fixtureCareers: CareerProfile[] = [
  {
    slug: "courtroom-star",
    title: "Courtroom Star",
    summary: "",
    dayToDay: [],
    pathToGetThere: [],
    prosCons: { pros: [], cons: [] },
    salaryRange: "",
    traits: { courtroom: 3, advocacy: 2 },
  },
  {
    slug: "deal-maker",
    title: "Deal Maker",
    summary: "",
    dayToDay: [],
    pathToGetThere: [],
    prosCons: { pros: [], cons: [] },
    salaryRange: "",
    traits: { business: 3, strategy: 2 },
  },
  {
    slug: "quiet-researcher",
    title: "Quiet Researcher",
    summary: "",
    dayToDay: [],
    pathToGetThere: [],
    prosCons: { pros: [], cons: [] },
    salaryRange: "",
    traits: { research: 3 },
  },
];

describe("scoreAnswers", () => {
  it("sums trait weights across all selected answers", () => {
    const selected: Traits[] = [{ courtroom: 2 }, { courtroom: 1, advocacy: 1 }];
    expect(scoreAnswers(selected)).toEqual({ courtroom: 3, advocacy: 1 });
  });

  it("returns an empty totals object when no answers were selected", () => {
    expect(scoreAnswers([])).toEqual({});
  });
});

describe("rankCareers", () => {
  it("ranks careers highest-score first", () => {
    const totals: Traits = { courtroom: 3, advocacy: 2 };
    const ranked = rankCareers(totals, fixtureCareers);
    expect(ranked[0].career.slug).toBe("courtroom-star");
  });
});

describe("getQuizResult", () => {
  it("returns the single top match and up to two runners-up", () => {
    const totals: Traits = { courtroom: 3, advocacy: 2 };
    const ranked = rankCareers(totals, fixtureCareers);
    const result = getQuizResult(ranked);
    expect(result.topMatches).toHaveLength(1);
    expect(result.topMatches[0].slug).toBe("courtroom-star");
    expect(result.runnersUp).toHaveLength(2);
  });

  it("returns multiple top matches when scores tie", () => {
    const tiedCareers: CareerProfile[] = [
      { ...fixtureCareers[0], slug: "a", traits: { courtroom: 1 } },
      { ...fixtureCareers[0], slug: "b", traits: { courtroom: 1 } },
      { ...fixtureCareers[0], slug: "c", traits: { courtroom: 0 } },
    ];
    const totals: Traits = { courtroom: 1 };
    const ranked = rankCareers(totals, tiedCareers);
    const result = getQuizResult(ranked);
    expect(result.topMatches.map((c) => c.slug).sort()).toEqual(["a", "b"]);
  });

  it("returns empty arrays when there are no careers", () => {
    const result = getQuizResult([]);
    expect(result.topMatches).toEqual([]);
    expect(result.runnersUp).toEqual([]);
  });
});
