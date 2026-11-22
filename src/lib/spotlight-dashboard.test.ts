import { describe, expect, it } from "vitest";
import { SPOTLIGHT_SEED } from "./spotlight";
import {
  availableSpotlightTags,
  filterSpotlightCandidates,
  quickReviewCandidate,
  sortSpotlightCandidates,
  spotlightDashboardStats,
  spotlightTagCounts,
} from "./spotlight-dashboard";

describe("Spotlight dashboard parity", () => {
  it("derives all four original statistics from the current candidates", () => {
    const stats = spotlightDashboardStats(SPOTLIGHT_SEED);
    expect(stats.total).toBe(40);
    expect(stats.average).toBe(Math.round(SPOTLIGHT_SEED.reduce((sum, candidate) => sum + candidate.overall, 0) / 40));
    expect(stats.shortlisted).toBe(SPOTLIGHT_SEED.filter((candidate) => candidate.status === "Shortlisted").length);
    expect(stats.highScores).toBe(SPOTLIGHT_SEED.filter((candidate) => candidate.overall >= 70).length);
    expect(spotlightDashboardStats([])).toEqual({ total: 0, average: 0, shortlisted: 0, highScores: 0 });
  });

  it("filters by a custom tag and calculates counts after the other active filters", () => {
    const candidates = SPOTLIGHT_SEED.map((candidate) => candidate.id === "001" ? { ...candidate, rating: 5, tags: [...candidate.tags, "Second look"] } : candidate);
    const tags = availableSpotlightTags(candidates, ["Second look", "Unused tag"]);
    const base = filterSpotlightCandidates(candidates, { search: "", rating: 5, status: "All", role: "All", tag: "All" });
    const counts = spotlightTagCounts(base, tags);
    expect(counts["Second look"]).toBe(1);
    expect(counts["Unused tag"]).toBe(0);
    expect(filterSpotlightCandidates(candidates, { search: "", rating: 5, status: "All", role: "All", tag: "Second look" }).map((candidate) => candidate.id)).toEqual(["001"]);
  });

  it("starts Quick Review with the first New candidate in the sorted visible queue", () => {
    const sorted = sortSpotlightCandidates(SPOTLIGHT_SEED, "score");
    const expected = sorted.find((candidate) => candidate.status === "New");
    expect(quickReviewCandidate(sorted)?.id).toBe(expected?.id);
    const rejectedOnly = SPOTLIGHT_SEED.filter((candidate) => candidate.status === "Rejected");
    expect(quickReviewCandidate(rejectedOnly)).toBeNull();
    expect(quickReviewCandidate([])).toBeNull();
  });

  it("keeps every restored assessment field populated without per-video scores", () => {
    for (const candidate of SPOTLIGHT_SEED) {
      expect(candidate.posting).toContain("G'intern");
      expect(candidate.stream).toBe("Marketing Automation Intern");
      expect(candidate.videoSubmitted).toBe(true);
      expect(candidate.answerBreakdown.cognitive.answered).toBe(20);
      expect(candidate.answerBreakdown.knowledge.answered).toBe(15);
      expect(candidate).not.toHaveProperty("videoScores");
    }
  });
});
