import { ArrowLeft, Check, Info, Play, Users } from "lucide-react";
import { useState } from "react";
import {
  QUESTION_THEME_RESPONSES,
  RESPONSE_THEME_IDS,
  responsesForTheme,
  themeCount,
  themesForCandidate,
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
  const currentThemes = themesForCandidate(candidate.id);
  const matchingResponses = selectedTheme ? responsesForTheme(selectedTheme) : [];
  const sampleSize = QUESTION_THEME_RESPONSES.length;

  return (
    <section className="mt-4 overflow-hidden rounded-xl border border-geo-line bg-card shadow-sm" data-testid="common-response-themes">
      <header className="geo-dots bg-geo-midnight px-4 py-4 text-geo-on-dark">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-geo-orange">{st("video.spotPick")}</p>
            <h3 className="mt-1.5 font-display text-xl font-semibold">{st("analysis.title")}</h3>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-geo-on-dark/65"><Users className="h-3.5 w-3.5" />{st("analysis.sample", { count: sampleSize })}</p>
          </div>
          <button onClick={onClose} className="flex shrink-0 items-center gap-1.5 rounded-lg border border-geo-on-dark/20 px-2.5 py-2 text-[10px] font-semibold hover:bg-geo-on-dark/10"><ArrowLeft className="h-3.5 w-3.5" />{st("analysis.close")}</button>
        </div>
      </header>

      <div className="p-4">
        <div className="rounded-lg border border-geo-line bg-geo-canvas p-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-geo-blue">{st("analysis.selectedVideo")}</p>
          <p className="mt-1.5 text-xs font-medium leading-5 text-geo-ink">{sq(3)}</p>
          <p className="mt-2 text-[9px] text-geo-muted">{st("video.demo")}</p>
        </div>

        <div className="mt-4">
          <h4 className="text-xs font-semibold text-geo-ink">{st("analysis.whyTitle")}</h4>
          <p className="mt-1.5 text-xs leading-5 text-geo-muted">{st("video.spotSummary")}</p>
        </div>

        <div className="mt-4 space-y-2">
          <Explanation letter="A" title={st("analysis.commonTitle")} text={st("analysis.commonText")} />
          <Explanation letter="B" title={st("analysis.addedTitle")} text={st("analysis.addedText")} accent />
          <Explanation letter="C" title={st("analysis.usefulTitle")} text={st("analysis.usefulText")} />
        </div>

        <div className="mt-5 flex items-end justify-between gap-3">
          <div><h4 className="text-xs font-semibold text-geo-ink">{st("analysis.title")}</h4><p className="mt-1 text-[10px] text-geo-muted">{st("analysis.instruction")}</p></div>
          <span className="shrink-0 font-display text-lg font-semibold text-geo-blue">{sampleSize}<span className="ml-1 text-[9px] font-normal uppercase tracking-wide text-geo-muted">{st("analysis.applicants")}</span></span>
        </div>

        <div className="mt-3 space-y-2">
          {RESPONSE_THEME_IDS.map((theme) => {
            const count = themeCount(theme);
            const mentioned = currentThemes.includes(theme);
            const selected = selectedTheme === theme;
            return (
              <button
                key={theme}
                data-testid={`theme-${theme}`}
                aria-pressed={selected}
                onClick={() => setSelectedTheme(selected ? null : theme)}
                className={`w-full rounded-lg border p-3 text-left transition ${selected ? "border-geo-blue bg-geo-blue/5" : mentioned ? "border-geo-orange/35 bg-geo-orange/[0.035] hover:border-geo-orange/60" : "border-geo-line hover:border-geo-blue/40 hover:bg-geo-canvas"}`}
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="min-w-0"><span className="block text-xs font-medium leading-5 text-geo-ink">{st(`analysis.${theme}`)}</span>{mentioned && <span className="mt-1 inline-flex items-center gap-1 text-[9px] font-semibold text-geo-orange"><Check className="h-3 w-3" />{st("analysis.mentioned")}</span>}</span>
                  <span className={`shrink-0 font-display text-xl font-semibold ${mentioned ? "text-geo-orange" : "text-geo-blue"}`}>{count}<span className="ml-1 font-spotlight text-[9px] font-normal text-geo-muted">{st("analysis.applicants")}</span></span>
                </span>
                <span className="relative mt-3 block h-2 rounded-full bg-geo-line/70" aria-hidden="true">
                  <span className={`absolute inset-y-0 left-0 rounded-full ${mentioned ? "bg-geo-orange/65" : "bg-geo-blue/65"}`} style={{ width: `${(count / sampleSize) * 100}%` }} />
                  <span className={`absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card ${mentioned ? "bg-geo-orange" : "bg-geo-blue"}`} style={{ left: `${(count / sampleSize) * 100}%` }} />
                </span>
              </button>
            );
          })}
        </div>

        {selectedTheme && <div className="mt-4 border-t border-geo-line pt-4" data-testid="theme-results">
          <h4 className="text-xs font-semibold text-geo-ink">{st(`analysis.${selectedTheme}`)}</h4>
          <p className="mt-1 text-[10px] text-geo-muted">{st("analysis.matching", { count: matchingResponses.length })}</p>
          <div className="mt-3 space-y-2">{matchingResponses.map(({ candidate: match }) => <article key={match.id} className="rounded-lg border border-geo-line bg-geo-canvas p-3">
            <div className="flex items-center justify-between gap-3"><div><p className="text-xs font-semibold text-geo-ink">{match.name}</p><p className="mt-0.5 text-[9px] text-geo-muted">{st("dashboard.candidateId", { id: match.id })} · Q3</p></div><button data-testid={`quick-compare-${match.id}`} onClick={() => onQuickCompare(match.id, 3)} className="flex shrink-0 items-center gap-1.5 rounded-md border border-geo-blue/25 bg-card px-2.5 py-1.5 text-[10px] font-semibold text-geo-blue hover:bg-geo-blue/5"><Play className="h-3 w-3" />{st("analysis.preview")}</button></div>
            <blockquote className="mt-2 border-l-2 border-geo-blue/30 pl-2.5 text-[10px] leading-4 text-geo-muted">“{THEME_EXCERPTS[selectedTheme]}”</blockquote>
          </article>)}</div>
        </div>}

        <div className="mt-4 flex gap-2 rounded-lg bg-geo-canvas p-3 text-[10px] leading-4 text-geo-muted"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-geo-blue" /><p>{st("analysis.overlap")} {st("analysis.notRecommendation")}</p></div>
      </div>
    </section>
  );
}

function Explanation({ letter, title, text, accent = false }: { letter: string; title: string; text: string; accent?: boolean }) {
  return <div className={`flex gap-3 rounded-lg border p-3 ${accent ? "border-geo-orange/25 bg-geo-orange/[0.045]" : "border-geo-line"}`}><span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${accent ? "bg-geo-orange text-geo-on-dark" : "bg-geo-blue/10 text-geo-blue"}`}>{letter}</span><div><h5 className="text-[11px] font-semibold text-geo-ink">{title}</h5><p className="mt-1 text-[11px] leading-5 text-geo-muted">{text}</p></div></div>;
}
