import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { I18nProvider } from "@/lib/i18n";
import { SpotlightStoreProvider, useSpotlightStore } from "@/lib/spotlight-store";
import { EvaluationColumn } from "./EvaluationColumn";

function Harness() {
  const { candidates } = useSpotlightStore();
  const candidate = candidates.find((item) => item.id === "001")!;
  return <EvaluationColumn candidate={candidate} onDeleted={vi.fn()} />;
}

function renderEvaluation() {
  return render(<I18nProvider><SpotlightStoreProvider><Harness /></SpotlightStoreProvider></I18nProvider>);
}

describe("Spotlight evaluation parity", () => {
  it("shows assessment scores and video submission without fabricated Q1–Q4 percentages", () => {
    renderEvaluation();
    expect(screen.getByText("Cognitive")).toBeInTheDocument();
    expect(screen.getByText("Knowledge")).toBeInTheDocument();
    expect(screen.getByText(/Video interview:/)).toBeInTheDocument();
    expect(screen.queryByText(/^Q[1-4]$/)).not.toBeInTheDocument();
  });

  it("submits demo feedback into a persistent visible local history", () => {
    renderEvaluation();
    fireEvent.click(screen.getByRole("button", { name: /Lever feedback/i }));
    expect(screen.getByText("No demo feedback has been saved for this candidate.")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Draft demo feedback"), { target: { value: "Strong follow-up example for the next review." } });
    fireEvent.click(screen.getByRole("button", { name: "Submit feedback" }));
    const history = screen.getByTestId("feedback-history");
    expect(within(history).getByText("Strong follow-up example for the next review.")).toBeInTheDocument();
    expect(within(history).getByText("Review scorecard")).toBeInTheDocument();
    expect(screen.getByLabelText("Draft demo feedback")).toHaveValue("");
  });
});
