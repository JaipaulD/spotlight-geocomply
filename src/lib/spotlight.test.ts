import { describe, expect, it } from "vitest";
import { orderedSpectrum, responsesInBand, spectrumPercentile, SPOTLIGHT_SEED, themeCount } from "./spotlight";

 describe("Spotlight seeded cohort", () => {
  it("contains exactly 40 fictional applicants", () => {
    expect(SPOTLIGHT_SEED).toHaveLength(40);
    expect(new Set(SPOTLIGHT_SEED.map((candidate) => candidate.email)).size).toBe(40);
  });

  it("uses Candidate 014 Q3 as SpotPick and Q2 as Candidate’s Pick", () => {
    const candidate = SPOTLIGHT_SEED.find((item) => item.id === "014");
    expect(candidate?.suggestedQ).toBe(3);
    expect(candidate?.choiceQ).toBe(2);
  });

  it("places Candidate 021 in the 40–60 percentile band", () => {
    const percentile = spectrumPercentile("021");
    expect(percentile).toBeGreaterThanOrEqual(40);
    expect(percentile).toBeLessThan(60);
    expect(responsesInBand(2).some((response) => response.candidate.id === "021")).toBe(true);
  });

  it("renders one tick for every eligible response", () => {
    expect(orderedSpectrum()).toHaveLength(40);
  });

  it("derives the stated theme counts from the same 40 responses", () => {
    expect(themeCount("unclear")).toBe(28);
    expect(themeCount("learning")).toBe(24);
    expect(themeCount("validation")).toBe(4);
  });
});
