import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";
import { SpotlightStoreProvider, useSpotlightStore } from "./spotlight-store";

function wrapper({ children }: { children: ReactNode }) {
  return <SpotlightStoreProvider>{children}</SpotlightStoreProvider>;
}

describe("Spotlight demo store", () => {
  it("changes pipeline stage without changing review status, rating, or tags", () => {
    const { result } = renderHook(() => useSpotlightStore(), { wrapper });
    const before = result.current.candidates.find((candidate) => candidate.id === "014")!;
    act(() => result.current.setCandidateStage("014", "Offer"));
    const after = result.current.candidates.find((candidate) => candidate.id === "014")!;
    expect(after.stage).toBe("Offer");
    expect(after.status).toBe(before.status);
    expect(after.rating).toBe(before.rating);
    expect(after.tags).toEqual(before.tags);
  });

  it("changes review status without changing pipeline stage", () => {
    const { result } = renderHook(() => useSpotlightStore(), { wrapper });
    act(() => result.current.setCandidateStage("014", "1st Interview"));
    act(() => result.current.setCandidateStatus("014", "Rejected"));
    const after = result.current.candidates.find((candidate) => candidate.id === "014")!;
    expect(after.stage).toBe("1st Interview");
    expect(after.status).toBe("Rejected");
  });

  it("deletes only the selected demo candidate and restores the full seed on demo reset", () => {
    const { result } = renderHook(() => useSpotlightStore(), { wrapper });
    act(() => result.current.deleteCandidate("014"));
    expect(result.current.candidates).toHaveLength(39);
    expect(result.current.candidates.some((candidate) => candidate.id === "014")).toBe(false);
    expect(result.current.candidates.some((candidate) => candidate.id === "013")).toBe(true);
    act(() => result.current.resetDemo());
    expect(result.current.candidates).toHaveLength(40);
    expect(result.current.candidates.some((candidate) => candidate.id === "014")).toBe(true);
  });

  it("registers custom tags once and clears them only on full demo reset", () => {
    const { result } = renderHook(() => useSpotlightStore(), { wrapper });
    act(() => {
      result.current.addCustomTag("Second look");
      result.current.addCustomTag("second look");
    });
    expect(result.current.customTags).toEqual(["Second look"]);
    act(() => result.current.setCandidateStage("014", "Applied"));
    expect(result.current.customTags).toEqual(["Second look"]);
    act(() => result.current.resetDemo());
    expect(result.current.customTags).toEqual([]);
  });
});
