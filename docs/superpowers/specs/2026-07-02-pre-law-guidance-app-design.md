# Pre-Law Guidance App — Design Spec

**Date:** 2026-07-02
**Status:** Approved for planning

## Purpose

A web app that helps high school students explore whether a legal career is right for them, and if so, which kind. It's meant to work standalone for a self-directed student, while still being usable alongside a guidance counselor or parent (no login required, so anyone can follow along on a shared screen or link).

The long-term vision includes both **career exploration** ("is this for me, and which path?") and **path preparation** (grade-by-grade roadmap toward law school). This spec covers **v1: career exploration only** — an interactive quiz that recommends legal career paths, backed by a small set of career profile pages. The roadmap/preparation feature is intentionally out of scope and will be its own follow-up project with its own spec.

## Goals (v1)

- A student can take a short quiz and get a personalized career recommendation (top match + 2 runners-up).
- A student can browse all career profiles directly without taking the quiz.
- Each profile gives a real sense of the job: day-to-day work, path to get there, pros/cons, salary range.
- No accounts, no backend, no data persistence — every visit is stateless.

## Non-Goals (v1)

- Grade-by-grade roadmap / checklist feature (future project).
- User accounts, saved results, or progress tracking.
- Resource directory (summer programs, scholarships, etc.) (future project).
- CMS or admin tooling for editing content — content is static data in the repo.

## Architecture

- **Framework:** Next.js (App Router), statically generated at build time. No backend server, no database.
- **Hosting:** Vercel, auto-deployed from git.
- **State:** Quiz answers live in client-side React state only; nothing persists across visits or reloads.
- **Styling:** Tailwind CSS.
- **Content:** Career profiles and quiz questions are static TypeScript data files in the repo, not a CMS.

This architecture was chosen over a plain Vite/React SPA or an Astro+React-islands setup because it gives static-generation SEO benefits for the career profile pages (important since students may find this via search or a shared link) while staying in a single, standard React-based framework that's easy to extend later.

## Pages & Routes

| Route | Purpose |
|---|---|
| `/` | Landing page: intro copy, "Take the Quiz" CTA, secondary link to browse all profiles. |
| `/quiz` | Interactive quiz, one question per screen, progress indicator. |
| `/quiz/results` | Shows top match career prominently + 2 runner-up profiles, each linking to its full profile page. "Retake quiz" action. Redirects to `/quiz` if visited without an active quiz session (no state). |
| `/careers` | Grid/list of all career profiles, browsable directly. |
| `/careers/[slug]` | Individual static profile page for one legal career. |

No auth, no dashboard, no other routes.

## Data Model

### Career profiles (`careers.ts`)

```ts
type CareerProfile = {
  slug: string;
  title: string;
  summary: string;              // 1-2 sentence hook
  dayToDay: string[];           // bullet points
  pathToGetThere: string[];     // bullets: HS -> college -> law school -> bar -> specialization
  prosCons: { pros: string[]; cons: string[] };
  salaryRange: string;
  traits: Record<string, number>; // same trait keys used by quiz scoring
};
```

v1 launches with **5-6 profiles**, e.g.: Corporate/Business Lawyer, Public Defender, Prosecutor (DA), Judge, Public Interest/Civil Rights Lawyer, Criminal Defense Attorney (exact final list to be confirmed during content writing).

### Quiz (`quiz.ts`)

```ts
type QuizQuestion = {
  question: string;
  options: {
    text: string;
    traitWeights: Record<string, number>; // e.g. { courtroom: 2, advocacy: 1 }
  }[];
};
```

~8-12 questions, each answer contributing weighted points to underlying traits (e.g. "likes courtroom drama," "prefers behind-the-scenes strategy," "driven by justice/advocacy").

### Scoring

1. Sum the `traitWeights` of the student's chosen answers into a running totals vector.
2. For each career profile, compare its `traits` vector against the totals (similarity comparison, e.g. dot product).
3. Rank all profiles by similarity score.
4. Show the top-ranked profile as the primary match, plus the next 2 as runners-up.
5. **Ties:** if two or more careers tie for the top score, show all tied careers as co-top matches rather than arbitrarily picking one.

## Visual Design

- Approachable, modern tone — not a stuffy corporate-law aesthetic.
- Clean, card-based layouts: career profiles as cards on `/careers`, quiz as one-question-per-screen with a progress bar.
- Friendly but professional color palette, avoiding generic navy/gold "law firm" clichés.
- Mobile-first, since students likely browse primarily on phones.
- Minimal imagery for v1 — icons per career type rather than sourced stock photography, keeping effort focused on content quality.

## Error Handling & Edge Cases

- Visiting `/quiz/results` without a completed quiz (no in-memory state) redirects back to `/quiz`.
- Unknown `/careers/[slug]` triggers Next.js `notFound()` → custom 404 page.
- Tied quiz scores are shown as co-top matches (see Scoring above).

## Testing

- **Unit tests** for the quiz scoring function — the one piece of real logic in the app. Cover ranking correctness and the tie-breaking case.
- **No automated e2e/browser suite for v1** — manual click-through is sufficient at this scale; revisit if the app grows in scope (e.g. once the roadmap feature is added).

## Future Work (explicitly out of scope for this spec)

- Grade-by-grade roadmap/checklist feature.
- Resource directory (summer programs, mock trial/debate clubs, scholarships, pre-law college programs).
- Accounts and persisted progress, if a future version needs it.
