import { describe, it, expect } from "vitest";
import { getHighlights, SEED } from "./candidates";

describe("Signal Discovery highlights", () => {
  it("shows two separate cards when choice and suggestion differ", () => {
    expect(getHighlights({ choiceQ: 1, suggestedQ: 4 })).toHaveLength(2);
  });
  it("merges into one card with both labels when they match", () => {
    expect(getHighlights({ choiceQ: 2, suggestedQ: 2 })).toEqual([{ q: 2, choice: true, suggested: true }]);
  });
  it("shows choice only when no suggestion is available", () => {
    expect(getHighlights({ choiceQ: 3, suggestedQ: null })).toEqual([{ q: 3, choice: true, suggested: false }]);
  });
  it("candidate A is Q1 choice, Q4 suggestion, 94%", () => {
    const a = SEED[0]!;
    expect([a.choiceQ, a.suggestedQ, a.overall]).toEqual([1, 4, 94]);
  });
});
