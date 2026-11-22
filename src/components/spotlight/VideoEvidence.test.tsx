import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { I18nProvider } from "@/lib/i18n";
import { SPOTLIGHT_QUESTIONS_EN, SPOTLIGHT_SEED, spotPickReasonFor, THEME_EXCERPTS } from "@/lib/spotlight";
import { QuickCompare } from "./QuickCompare";
import { VideoEvidence } from "./VideoEvidence";

const candidate = (id: string) => SPOTLIGHT_SEED.find((item) => item.id === id)!;

function evidenceView(id: string, onQuickCompare = vi.fn()) {
  return <I18nProvider><VideoEvidence candidate={candidate(id)} onQuickCompare={onQuickCompare} /></I18nProvider>;
}

describe("candidate-specific video evidence", () => {
  it("opens Noah's Q1 SpotPick and compares only other Q1 answers", () => {
    const onQuickCompare = vi.fn();
    render(evidenceView("002", onQuickCompare));
    const reason = spotPickReasonFor(candidate("002"));

    expect(screen.getByTestId("active-question")).toHaveTextContent("Question 1");
    expect(screen.getByTestId("active-question")).toHaveTextContent(SPOTLIGHT_QUESTIONS_EN[0]);
    expect(screen.getByRole("button", { name: /SpotPick Q1/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(reason.excerpt, { exact: false })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "See other answers" }));
    expect(screen.getByTestId("common-response-themes")).toHaveTextContent(SPOTLIGHT_QUESTIONS_EN[0]);
    expect(screen.getByTestId("theme-global")).toBeInTheDocument();
    expect(screen.queryByTestId("theme-manager")).not.toBeInTheDocument();

    fireEvent.click(screen.getByTestId("theme-global"));
    fireEvent.click(screen.getAllByRole("button", { name: "Watch answer" })[0]!);
    expect(onQuickCompare).toHaveBeenCalledWith(expect.any(String), 1);
  });

  it("shows Maya's real peer count and response-specific qualities with an optional method explanation", () => {
    render(evidenceView("014"));
    expect(screen.getByTestId("spotpick-evidence")).toHaveTextContent(THEME_EXCERPTS.test);
    expect(screen.getByTestId("spotpick-peer-count")).toHaveTextContent("6 of 40");
    expect(screen.getByTestId("spotpick-qualities")).toHaveTextContent("Innovation · Agility");

    const methodToggle = screen.getByText("How does Spotlight choose?");
    const details = methodToggle.closest("details");
    expect(details).not.toHaveAttribute("open");
    fireEvent.click(methodToggle);
    expect(details).toHaveAttribute("open");
  });

  it("updates evidence, comparison counts, and qualities across five applicants and all four questions", () => {
    const view = render(evidenceView("002"));
    for (const id of ["002", "011", "014", "012", "007"]) {
      view.rerender(evidenceView(id));
      const reason = spotPickReasonFor(candidate(id));
      expect(screen.getByTestId("active-question")).toHaveTextContent(`Question ${reason.question}`);
      expect(screen.getByTestId("spotpick-evidence")).toHaveTextContent(reason.excerpt);
      expect(screen.getByTestId("spotpick-peer-count")).toHaveTextContent(`${reason.matchingApplicants} of ${reason.cohortSize}`);
      expect(screen.getByTestId("spotpick-qualities").textContent).not.toBe("");
    }
  });

  it("resets the active video and analysis when switching to Maya's Q3 SpotPick", () => {
    const view = render(evidenceView("002"));
    fireEvent.click(screen.getByRole("button", { name: "See other answers" }));
    view.rerender(evidenceView("014"));

    expect(screen.getByTestId("active-question")).toHaveTextContent("Question 3");
    expect(screen.getByTestId("active-question")).toHaveTextContent(SPOTLIGHT_QUESTIONS_EN[2]);
    expect(screen.getByRole("button", { name: /SpotPick Q3/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: /Candidate’s Pick Q2/ })).toHaveAttribute("aria-pressed", "false");
    expect(screen.queryByTestId("common-response-themes")).not.toBeInTheDocument();
  });

  it("keeps Quick Compare on the requested question and candidate transcript", () => {
    render(<I18nProvider><QuickCompare original={candidate("002")} candidate={candidate("005")} question={1} onReturn={vi.fn()} onOpenFull={vi.fn()} /></I18nProvider>);
    expect(screen.getByTestId("compare-active-question")).toHaveTextContent("Question 1");
    expect(screen.getByTestId("compare-active-question")).toHaveTextContent(SPOTLIGHT_QUESTIONS_EN[0]);
    expect(screen.getByText(/My favorite projects combine writing/)).toBeInTheDocument();
    expect(screen.queryByText(SPOTLIGHT_QUESTIONS_EN[2])).not.toBeInTheDocument();
  });
});
