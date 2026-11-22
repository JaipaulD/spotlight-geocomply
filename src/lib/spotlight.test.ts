import { describe, expect, it } from "vitest";
import {
  QUESTION_THEME_RESPONSES,
  RESPONSE_THEME_IDS,
  responsesForTheme,
  ratingForScore,
  SPOTLIGHT_QUESTION_VERSION,
  SPOTLIGHT_QUESTIONS_EN,
  SPOTLIGHT_SEED,
  spotPickThemeFor,
  themeCount,
  themesForCandidate,
  transcriptFor,
  THEME_EXCERPTS,
} from "./spotlight";
import { spotlightQuestion } from "./spotlight-i18n";

describe("Spotlight questions and fictional cohort", () => {
  it("uses the four supplied full question strings", () => {
    expect(SPOTLIGHT_QUESTIONS_EN).toEqual([
      "Tell us about yourself and why you want to work at GeoComply.",
      "Tell us about a time you noticed a problem and did something about it.",
      "When you're given a task and aren't sure how to begin, what would you do?",
      "Tell us about a time your plans changed unexpectedly. What happened, and what did you do?",
    ]);
  });

  it("translates the revised Q3 into Vietnamese and Polish", () => {
    expect(spotlightQuestion("vi", 3)).toBe("Khi được giao một nhiệm vụ mà bạn không chắc nên bắt đầu như thế nào, bạn sẽ làm gì?");
    expect(spotlightQuestion("pl", 3)).toBe("Co zrobiłbyś/zrobiłabyś, gdy otrzymujesz zadanie i nie wiesz, od czego zacząć?");
  });

  it("scopes every localized question set to its assessment version", () => {
    for (const language of ["en", "vi", "pl"] as const) {
      expect(spotlightQuestion(language, 1, SPOTLIGHT_QUESTION_VERSION).length).toBeGreaterThan(20);
      expect(spotlightQuestion(language, 1, "historical-version")).toBe("");
    }
  });

  it("contains exactly 40 fictional applicants in one question cohort", () => {
    expect(SPOTLIGHT_SEED).toHaveLength(40);
    expect(new Set(SPOTLIGHT_SEED.map((candidate) => candidate.email)).size).toBe(40);
    expect(new Set(SPOTLIGHT_SEED.map((candidate) => candidate.cohort)).size).toBe(1);
    expect(new Set(SPOTLIGHT_SEED.map((candidate) => candidate.questionVersion)).size).toBe(1);
  });

  it("maps assessment scores to consistent one-to-five-star ratings", () => {
    expect([59, 60, 69, 70, 79, 80, 89, 90, 100].map(ratingForScore)).toEqual([1, 2, 2, 3, 3, 4, 4, 5, 5]);
  });

  it("gives every seeded applicant a rating consistent with their overall score", () => {
    for (const candidate of SPOTLIGHT_SEED) {
      expect(candidate.rating).toBe(ratingForScore(candidate.overall));
      expect(candidate.rating).toBeGreaterThanOrEqual(1);
      expect(candidate.rating).toBeLessThanOrEqual(5);
    }
  });

  it("keeps Candidate 014 Q3 SpotPick separate from Q2 Candidate’s Pick", () => {
    const candidate = SPOTLIGHT_SEED.find((item) => item.id === "014");
    expect(candidate?.suggestedQ).toBe(3);
    expect(candidate?.choiceQ).toBe(2);
  });

  it("gives all 40 applicants a transcript-backed SpotPick and a Candidate’s Pick", () => {
    for (const candidate of SPOTLIGHT_SEED) {
      expect(candidate.suggestedQ).toBe(3);
      expect(candidate.choiceQ).toBeGreaterThanOrEqual(1);
      expect(candidate.choiceQ).toBeLessThanOrEqual(4);
      const reason = spotPickThemeFor(candidate.id);
      expect(themesForCandidate(candidate.id)).toContain(reason);
      expect(transcriptFor(candidate.id, candidate.suggestedQ).map((segment) => segment.text)).toContain(THEME_EXCERPTS[reason]);
    }
  });

  it("derives the four stated theme counts from the same 40 Q3 responses", () => {
    expect(QUESTION_THEME_RESPONSES).toHaveLength(40);
    expect(RESPONSE_THEME_IDS.map((theme) => themeCount(theme))).toEqual([26, 18, 14, 6]);
  });

  it("returns exactly the six applicants whose Q3 transcripts mention a small test", () => {
    const responses = responsesForTheme("test");
    expect(responses.map((response) => response.candidate.id)).toEqual(["007", "014", "021", "028", "032", "036"]);
    for (const response of responses) {
      expect(transcriptFor(response.candidate.id, 3).some((segment) => segment.text === THEME_EXCERPTS.test)).toBe(true);
      expect(response.question).toBe(3);
    }
  });

  it("keeps every displayed theme excerpt traceable to that applicant’s Q3 transcript", () => {
    for (const theme of RESPONSE_THEME_IDS) {
      for (const response of responsesForTheme(theme)) {
        expect(transcriptFor(response.candidate.id, 3).map((segment) => segment.text)).toContain(THEME_EXCERPTS[theme]);
      }
    }
  });
});
