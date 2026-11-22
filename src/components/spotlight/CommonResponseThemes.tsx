import { Info, Play, X } from "lucide-react";
import { useState } from "react";
import {
  comparisonResponsesFor,
  responsesForTheme,
  themeCount,
  themeIdsForQuestion,
  THEME_EXCERPTS,
  type ResponseThemeId,
  type SpotlightCandidate,
} from "@/lib/spotlight";
import { useSpotlightI18n } from "@/lib/spotlight-i18n";

export function CommonResponseThemes({ candidate, onClose, onQuickCompare }: {
  candidate: SpotlightCandidate;
  onClose: () => void;
  onQuickCompare: (candidateId: string, question: number) => void;
}) {
  const { st, sq } = useSpotlightI18n();
  const [selectedTheme, setSelectedTheme] = useState<ResponseThemeId | null>(null);
  const question = candidate.suggestedQ;
  const themeIds = themeIdsForQuestion(question);
  const matchingResponses = selectedTheme ? responsesForTheme(selectedTheme, question, candidate) : [];
  const sampleSize = comparisonResponsesFor(candidate, question).length;

  return (
    <section className="mt-4 overflow-hidden rounded-xl border border-geo-line bg-card shadow-sm" data-testid="common-response-themes">
      <header className="flex items-start justify-between gap-3 border-b border-geo-line px-4 py-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-geo-orange">{st("video.spotPick")}</p>
          <h3 className="mt-1.5 font-display text-xl font-semibold text-geo-ink">{st("analysis.title")}</h3>
          <p className="mt-1 text-sm text-geo-muted">{st("analysis.sample", { count: sampleSize })}</p>
        </div>
        <button onClick={onClose} aria-label={st("analysis.close")} title={st("analysis.close")} className="flex shrink-0 rounded-lg border border-geo-line p-2 text-geo-muted hover:bg-geo-canvas hover:text-geo-ink"><X className="h-4 w-4" /></button>
      </header>

      <div className="p-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-geo-blue">{st("analysis.selectedVideo", { number: question })}</p>
          <p className="mt-1.5 text-sm font-medium leading-6 text-geo-ink">{sq(question, candidate.questionVersion)}</p>
        </div>

        <p className="mt-5 text-sm font-medium text-geo-ink">{st("analysis.instruction")}</p>
        <div className="mt-3 border-b border-geo-line px-1">
          <div className="grid grid-cols-4 items-end gap-1 sm:gap-3">
            {themeIds.map((theme) => {
              const count = themeCount(theme, question, candidate);
              const selected = selectedTheme === theme;
              const label = st(`analysis.${theme}`);
              return (
                <button
                  key={theme}
                  data-testid={`theme-${theme}`}
                  aria-label={`${label}: ${count} ${st("analysis.applicants")}`}
                  aria-pressed={selected}
                  onClick={() => setSelectedTheme(selected ? null : theme)}
                  className={`min-w-0 rounded-t-lg px-1 pt-2 text-center transition ${selected ? "bg-geo-blue/10" : "hover:bg-geo-canvas"}`}
                >
                  <span className="block font-display text-lg font-semibold tabular-nums text-geo-blue">{count}</span>
                  <span className="mt-1 flex h-32 items-end justify-center">
                    <span className={`w-10 max-w-full rounded-t-md transition sm:w-14 ${selected ? "bg-geo-blue-dark" : "bg-geo-blue hover:bg-geo-blue-dark"}`} style={{ height: `${(count / sampleSize) * 100}%` }} />
                  </span>
                  <span className="mt-2 block min-h-10 pb-2 text-xs font-medium leading-4 text-geo-ink sm:text-sm sm:leading-5">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {selectedTheme && <div className="mt-4 border-t border-geo-line pt-4" data-testid="theme-results" aria-live="polite">
          <h4 className="text-sm font-semibold text-geo-ink">{st(`analysis.${selectedTheme}`)}</h4>
          <p className="mt-1 text-sm text-geo-muted">{st("analysis.matching", { count: matchingResponses.length })}</p>
          <div className="mt-3 space-y-2">{matchingResponses.map(({ candidate: match }) => <article key={match.id} className="rounded-lg border border-geo-line bg-geo-canvas p-3">
            <div className="flex items-center justify-between gap-3"><div><p className="text-sm font-semibold text-geo-ink">{match.name}</p><p className="mt-0.5 text-xs text-geo-muted">{st("dashboard.candidateId", { id: match.id })} · Q{question}</p></div><button data-testid={`quick-compare-${match.id}`} onClick={() => onQuickCompare(match.id, question)} className="flex shrink-0 items-center gap-1.5 rounded-md border border-geo-blue/25 bg-card px-2.5 py-2 text-xs font-semibold text-geo-blue hover:bg-geo-blue/5"><Play className="h-3 w-3" />{st("analysis.preview")}</button></div>
            <blockquote className="mt-2 border-l-2 border-geo-blue/30 pl-2.5 text-sm leading-5 text-geo-muted">“{THEME_EXCERPTS[selectedTheme]}”</blockquote>
          </article>)}</div>
        </div>}

        <div className="mt-4 flex gap-2 rounded-lg bg-geo-canvas p-3 text-xs leading-5 text-geo-muted"><Info className="mt-0.5 h-4 w-4 shrink-0 text-geo-blue" /><p>{st("analysis.overlap")} {st("analysis.notRecommendation")}</p></div>
      </div>
    </section>
  );
}
