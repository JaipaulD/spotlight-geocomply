import { useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, Info, ScanSearch, Users } from "lucide-react";
import { orderedSpectrum, responsesInBand, spectrumBandFor, spectrumPercentile, themeCount, SPECTRUM_RESPONSES } from "@/lib/spotlight";
import { useSpotlightI18n } from "@/lib/spotlight-i18n";
import type { SpotlightCandidate } from "@/lib/spotlight";

const BANDS = [[0, 20], [20, 40], [40, 60], [60, 80], [80, 100]] as const;

export function ResponseSpectrum({ candidate, onClose, onQuickCompare }: {
  candidate: SpotlightCandidate;
  onClose: () => void;
  onQuickCompare: (candidateId: string) => void;
}) {
  const { st } = useSpotlightI18n();
  const [band, setBand] = useState(spectrumBandFor(candidate.id));
  const ordered = useMemo(() => orderedSpectrum(), []);
  const response = SPECTRUM_RESPONSES.find((item) => item.candidate.id === candidate.id) ?? SPECTRUM_RESPONSES[0];
  const bandResponses = responsesInBand(band);
  if (!response) return null;

  return (
    <div className="flex h-full min-h-0 flex-col bg-geo-midnight text-geo-on-dark" data-testid="response-spectrum">
      <div className="flex items-start justify-between gap-4 border-b border-geo-on-dark/10 px-5 py-4">
        <div>
          <div className="flex items-center gap-2 text-geo-orange"><ScanSearch className="h-4 w-4" /><span className="text-[10px] font-bold uppercase tracking-[0.18em]">{st("video.spotPick")}</span></div>
          <h3 className="mt-2 font-display text-xl font-semibold">{st("analysis.title")}</h3>
          <p className="mt-1 text-xs leading-5 text-geo-on-dark/55">{st("analysis.subtitle")}</p>
        </div>
        <button onClick={onClose} className="flex shrink-0 items-center gap-2 rounded-lg border border-geo-on-dark/15 px-3 py-2 text-xs font-medium transition hover:bg-geo-on-dark/10"><ArrowLeft className="h-3.5 w-3.5" />{st("analysis.close")}</button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-geo-on-dark/50">
          <span className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" />{st("analysis.eligible", { count: ordered.length, cohort: candidate.cohort })}</span>
          <span>{candidate.questionVersion}</span>
        </div>

        <section className="mt-5 rounded-xl border border-geo-on-dark/10 bg-geo-on-dark/[0.04] p-4">
          <h4 className="text-xs font-semibold text-geo-on-dark/85">{st("analysis.relevance")}</h4>
          <p className="mt-2 text-xs leading-5 text-geo-on-dark/55">{st("analysis.relevanceText")}</p>
        </section>

        <section className="mt-5">
          <h4 className="text-xs font-semibold text-geo-on-dark/85">{st("analysis.themes")}</h4>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {(["unclear", "learning", "validation"] as const).map((theme) => (
              <div key={theme} className="rounded-lg border border-geo-on-dark/10 p-3">
                <div className="font-display text-2xl font-semibold text-geo-orange">{themeCount(theme)}<span className="text-sm text-geo-on-dark/35">/{ordered.length}</span></div>
                <p className="mt-1 text-[10px] leading-4 text-geo-on-dark/55">{st(`analysis.${theme}`)}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5 rounded-xl border border-geo-orange/30 bg-geo-orange/10 p-4">
          <div className="flex items-start justify-between gap-4">
            <div><h4 className="text-xs font-semibold text-geo-orange">{st("analysis.selected")}</h4><p className="mt-2 text-xs leading-5 text-geo-on-dark/65">{candidate.id === "014" ? st("analysis.selectedText") : st("analysis.genericText")}</p></div>
            <div className="shrink-0 text-right"><div className="font-display text-3xl font-semibold">{response.score}</div><div className="text-[9px] uppercase tracking-wider text-geo-on-dark/40">{st("analysis.score")}</div></div>
          </div>
        </section>

        <section className="mt-6">
          <div className="flex items-end justify-between gap-3"><h4 className="text-xs font-semibold text-geo-on-dark/85">{st("analysis.bands")}</h4><span className="text-[10px] text-geo-on-dark/40">{st("analysis.percentile")}: {spectrumPercentile(candidate.id)}</span></div>
          <div className="mt-3 grid grid-cols-5 gap-1">
            {BANDS.map(([start, end], index) => (
              <button key={start} onClick={() => setBand(index)} aria-pressed={band === index} className={`rounded-md border px-1 py-2 text-[9px] font-semibold transition ${band === index ? "border-geo-blue bg-geo-blue text-geo-on-dark" : "border-geo-on-dark/10 bg-geo-on-dark/[0.04] text-geo-on-dark/50 hover:bg-geo-on-dark/10"}`}>
                {st("analysis.band", { start, end })}
              </button>
            ))}
          </div>
          <div className="relative mx-2 mt-8 h-12 border-t border-geo-on-dark/20">
            {ordered.map((item) => {
              const active = item.candidate.id === candidate.id;
              const inBand = spectrumBandFor(item.candidate.id) === band;
              return <button key={item.candidate.id} onClick={() => onQuickCompare(item.candidate.id)} aria-label={st("analysis.tick", { id: item.candidate.id, score: item.score })} className={`absolute -top-2 h-5 w-1.5 -translate-x-1/2 rounded-full transition hover:h-7 ${active ? "bg-geo-orange" : "bg-geo-blue"} ${inBand ? "opacity-100" : "opacity-20"}`} style={{ left: `${item.score}%` }} />;
            })}
          </div>
          <p className="text-[10px] text-geo-on-dark/40">{st("analysis.selectBand")}</p>
        </section>

        <section className="mt-5">
          <div className="mb-2 flex items-center justify-between"><h4 className="text-xs font-semibold text-geo-on-dark/85">{st("analysis.band", { start: BANDS[band]?.[0] ?? 0, end: BANDS[band]?.[1] ?? 20 })}</h4><span className="text-[10px] text-geo-on-dark/40">{st("analysis.responses", { count: bandResponses.length })}</span></div>
          <div className="space-y-2">
            {bandResponses.map((item) => (
              <div key={item.candidate.id} className={`flex items-center justify-between gap-3 rounded-lg border p-3 ${item.candidate.id === candidate.id ? "border-geo-orange/40 bg-geo-orange/10" : "border-geo-on-dark/10 bg-geo-on-dark/[0.03]"}`}>
                <div className="flex items-center gap-3"><span className={`h-2 w-2 rounded-full ${item.candidate.id === candidate.id ? "bg-geo-orange" : "bg-geo-blue"}`} /><div><p className="text-xs font-medium">{item.candidate.name}</p><p className="text-[10px] text-geo-on-dark/40">{st("dashboard.candidateId", { id: item.candidate.id })} · {item.score}/100</p></div></div>
                <button data-testid={`quick-compare-${item.candidate.id}`} onClick={() => onQuickCompare(item.candidate.id)} className="flex items-center gap-1 rounded-md border border-geo-on-dark/15 px-2.5 py-1.5 text-[10px] font-semibold hover:bg-geo-on-dark/10">{st("analysis.quickCompare")}<ArrowUpRight className="h-3 w-3" /></button>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-6 flex gap-2 rounded-lg border border-geo-on-dark/10 p-3 text-[10px] leading-4 text-geo-on-dark/45"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-geo-orange" /><p><strong className="text-geo-on-dark/70">{st("analysis.disclaimer")}</strong><br />{st("analysis.notRecommendation")}</p></div>
      </div>
    </div>
  );
}
