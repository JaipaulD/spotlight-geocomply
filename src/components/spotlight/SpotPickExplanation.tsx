import { CheckCircle2, ChevronDown, ChevronRight, CircleHelp, Lightbulb, Users } from "lucide-react";
import { spotPickReasonFor, type SpotlightCandidate } from "@/lib/spotlight";
import { useSpotlightI18n } from "@/lib/spotlight-i18n";

export function SpotPickExplanation({ candidate, showAnalysis, onToggleAnalysis }: {
  candidate: SpotlightCandidate;
  showAnalysis: boolean;
  onToggleAnalysis: () => void;
}) {
  const { st } = useSpotlightI18n();
  const reason = spotPickReasonFor(candidate);
  const commonApproaches = reason.commonThemes.map((theme) => st(`analysis.${theme}`)).join(" · ");
  const qualities = reason.qualities.map((quality) => st(`video.quality.${quality}`)).join(" · ");

  return (
    <section className="mt-4 rounded-xl border border-geo-orange/25 bg-card p-4" data-testid="spotpick-explanation">
      <div className="flex items-center gap-2 text-geo-orange">
        <CircleHelp className="h-4 w-4 shrink-0" />
        <h4 className="text-sm font-semibold">{st("video.why")}</h4>
      </div>
      <p className="mt-2 text-sm font-semibold leading-6 text-geo-ink">{st("video.spotLead")}</p>

      <div className="mt-4 space-y-4">
        <div className="flex gap-3">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-geo-orange" />
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wide text-geo-ink">{st("video.relevantSpecific")}</h5>
            <blockquote className="mt-1 border-l-2 border-geo-orange/35 pl-3 text-sm leading-6 text-geo-ink" data-testid="spotpick-evidence">“{reason.excerpt}”</blockquote>
          </div>
        </div>

        <div className="flex gap-3">
          <Users className="mt-0.5 h-4 w-4 shrink-0 text-geo-orange" />
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wide text-geo-ink">{st("video.differentCommon")}</h5>
            <p className="mt-1 text-sm leading-6 text-geo-ink">
              <strong className="mr-1.5 font-display text-lg font-semibold tabular-nums text-geo-orange" data-testid="spotpick-peer-count">{st("video.peerCount", { matches: reason.matchingApplicants, total: reason.cohortSize })}</strong>
              {st("video.applicantsMentioned", { theme: st(`analysis.${reason.theme}`).toLocaleLowerCase() })}
            </p>
            {commonApproaches && <p className="mt-1 text-xs leading-5 text-geo-muted">{st("video.commonApproaches", { themes: commonApproaches })}</p>}
            <p className="mt-1 text-xs leading-5 text-geo-muted">{st("video.demo")}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-geo-orange" />
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wide text-geo-ink">{st("video.worthExamining")}</h5>
            <p className="mt-1 text-sm leading-6 text-geo-ink">
              <span className="font-semibold">{st("video.potentialSignals")}: </span>
              <span className="font-semibold text-geo-orange" data-testid="spotpick-qualities">{qualities}</span>
            </p>
            <p className="mt-1 text-sm leading-6 text-geo-muted">{st(`video.signal.${reason.theme}`)}</p>
          </div>
        </div>
      </div>

      <details className="group mt-4 border-t border-geo-line pt-3">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-semibold text-geo-blue marker:hidden">
          {st("video.selectionQuestion")}
          <ChevronDown className="h-3.5 w-3.5 transition group-open:rotate-180" />
        </summary>
        <p className="mt-2 text-xs leading-5 text-geo-muted">{st("video.selectionExplanation")}</p>
      </details>

      <button aria-expanded={showAnalysis} onClick={onToggleAnalysis} className="mt-3 flex items-center gap-2 rounded-lg bg-geo-blue px-3 py-2 text-sm font-semibold text-geo-on-dark hover:bg-geo-blue-dark">
        {showAnalysis ? st("analysis.hide") : st("video.explore")}
        <ChevronRight className={`h-3.5 w-3.5 transition ${showAnalysis ? "rotate-90" : ""}`} />
      </button>
      <p className="mt-3 border-t border-geo-line pt-3 text-xs leading-5 text-geo-muted">{st("video.decisionNote")}</p>
    </section>
  );
}
