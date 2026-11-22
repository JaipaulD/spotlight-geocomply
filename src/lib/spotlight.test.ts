import { describe, expect, it } from "vitest";
import {
  comparisonResponsesFor,
  QUESTION_THEME_RESPONSES,
  ratingForScore,
  responsesForTheme,
  selectSpotPickQuestion,
  SPOTLIGHT_QUESTION_VERSION,
  SPOTLIGHT_QUESTIONS_EN,
  SPOTLIGHT_SEED,
  spotPickReasonFor,
  themeCount,
  themeIdsForQuestion,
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
});

describe("candidate-specific demo evidence prioritization", () => {
  it("keeps Maya's Q3 SpotPick independent from her Q2 Candidate’s Pick", () => {
    const candidate = SPOTLIGHT_SEED.find((item) => item.id === "014");
    expect(candidate?.suggestedQ).toBe(3);
    expect(candidate?.choiceQ).toBe(2);
    expect(spotPickReasonFor(candidate!).theme).toBe("test");
  });

  it("naturally selects evidence across all four questions without balancing the assignments", () => {
    expect([1, 2, 3, 4].map((question) => SPOTLIGHT_SEED.filter((candidate) => candidate.suggestedQ === question).length)).toEqual([10, 11, 8, 11]);
    expect(SPOTLIGHT_SEED.map((candidate) => candidate.suggestedQ)).toEqual(SPOTLIGHT_SEED.map((candidate) => selectSpotPickQuestion(candidate.id)));
  });

  it("selects five representative answers for their actual transcript evidence", () => {
    const examples = [
      { id: "002", question: 1, theme: "global" },
      { id: "011", question: 2, theme: "ownership" },
      { id: "014", question: 3, theme: "test" },
      { id: "012", question: 4, theme: "replan" },
      { id: "007", question: 3, theme: "test" },
    ] as const;
    for (const example of examples) {
      const candidate = SPOTLIGHT_SEED.find((item) => item.id === example.id)!;
      const reason = spotPickReasonFor(candidate);
      expect(candidate.suggestedQ).toBe(example.question);
      expect(reason.theme).toBe(example.theme);
      expect(transcriptFor(candidate.id, example.question).map((segment) => segment.text)).toContain(THEME_EXCERPTS[example.theme]);
    }
  });

  it("gives every applicant a SpotPick reason traceable to their own selected transcript", () => {
    for (const candidate of SPOTLIGHT_SEED) {
      const reason = spotPickReasonFor(candidate);
      expect(reason.question).toBe(candidate.suggestedQ);
      expect(themesForCandidate(candidate.id, candidate.suggestedQ)).toContain(reason.theme);
      expect(transcriptFor(candidate.id, candidate.suggestedQ).map((segment) => segment.text)).toContain(reason.excerpt);
      expect(reason.cohortSize).toBe(40);
      expect(reason.matchingApplicants).toBe(themeCount(reason.theme, candidate.suggestedQ, candidate));
      expect(candidate.choiceQ).toBeGreaterThanOrEqual(1);
      expect(candidate.choiceQ).toBeLessThanOrEqual(4);
    }
  });

  it("grounds Maya's comparison and potential signals in her actual Q3 response", () => {
    const maya = SPOTLIGHT_SEED.find((candidate) => candidate.id === "014")!;
    const reason = spotPickReasonFor(maya);
    expect(reason.matchingApplicants).toBe(6);
    expect(reason.cohortSize).toBe(40);
    expect(reason.commonThemes).toEqual(["manager", "research"]);
    expect(reason.qualities).toEqual(["innovation", "agility"]);
    expect(reason.commonThemes.every((theme) => themeCount(theme, reason.question, maya) > reason.matchingApplicants)).toBe(true);
  });

  it("provides response-specific comparison alternatives and qualities for every applicant", () => {
    const qualitySets = new Set<string>();
    for (const candidate of SPOTLIGHT_SEED) {
      const reason = spotPickReasonFor(candidate);
      expect(reason.commonThemes).not.toContain(reason.theme);
      expect(reason.commonThemes.length).toBeGreaterThan(0);
      expect(reason.qualities.length).toBeGreaterThan(0);
      for (const theme of reason.commonThemes) {
        expect(themeCount(theme, candidate.suggestedQ, candidate)).toBeGreaterThan(0);
        expect(comparisonResponsesFor(candidate, candidate.suggestedQ).every((response) => response.question === candidate.suggestedQ)).toBe(true);
      }
      qualitySets.add(reason.qualities.join(","));
    }
    expect(qualitySets.size).toBeGreaterThan(1);
  });

  it("provides varied direct demo transcripts and themes for every question", () => {
    expect(QUESTION_THEME_RESPONSES).toHaveLength(160);
    for (const candidate of SPOTLIGHT_SEED) {
      for (const question of [1, 2, 3, 4]) {
        expect(comparisonResponsesFor(candidate, question)).toHaveLength(40);
        expect(themeIdsForQuestion(question)).toHaveLength(4);
        expect(themesForCandidate(candidate.id, question).length).toBeGreaterThan(0);
        expect(transcriptFor(candidate.id, question).length).toBeGreaterThan(0);
      }
    }
  });

  it("preserves the established Q3 comparison counts and six small-test answers", () => {
    expect(themeIdsForQuestion(3).map((theme) => themeCount(theme, 3))).toEqual([26, 18, 14, 6]);
    const responses = responsesForTheme("test", 3);
    expect(responses.map((response) => response.candidate.id)).toEqual(["007", "014", "021", "028", "032", "036"]);
    for (const response of responses) {
      expect(transcriptFor(response.candidate.id, 3).some((segment) => segment.text === THEME_EXCERPTS.test)).toBe(true);
      expect(response.question).toBe(3);
    }
  });

  it("limits comparisons to the same role, cohort, question, and question version", () => {
    const candidate = SPOTLIGHT_SEED[0]!;
    const otherVersion = { ...candidate, questionVersion: "historical-version" };
    expect(comparisonResponsesFor(otherVersion, candidate.suggestedQ)).toHaveLength(0);
    for (const response of responsesForTheme("ownership", 2, candidate)) {
      expect(response.question).toBe(2);
      expect(response.candidate.posting).toBe(candidate.posting);
      expect(response.candidate.cohort).toBe(candidate.cohort);
      expect(response.candidate.questionVersion).toBe(candidate.questionVersion);
    }
  });
});
