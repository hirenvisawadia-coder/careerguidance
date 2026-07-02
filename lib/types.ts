export const TRAIT_KEYS = [
  "courtroom",
  "strategy",
  "advocacy",
  "research",
  "publicService",
  "business",
  "neutrality",
] as const;

export type TraitKey = (typeof TRAIT_KEYS)[number];

export type Traits = Partial<Record<TraitKey, number>>;

export type CareerProfile = {
  slug: string;
  title: string;
  summary: string;
  dayToDay: string[];
  pathToGetThere: string[];
  prosCons: { pros: string[]; cons: string[] };
  salaryRange: string;
  traits: Traits;
};

export type QuizOption = {
  text: string;
  traitWeights: Traits;
};

export type QuizQuestion = {
  question: string;
  options: QuizOption[];
};
