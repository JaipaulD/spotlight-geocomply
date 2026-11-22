import { ArrowLeft, ArrowUpRight, GitCompareArrows, ShieldCheck } from "lucide-react";
import { useRef } from "react";
import { formatTimestamp, spotlightVideoFor, transcriptFor, type SpotlightCandidate } from "@/lib/spotlight";
import { useSpotlightI18n } from "@/lib/spotlight-i18n";

export function QuickCompare({ original, candidate, question, onReturn, onOpenFull }: {
  original: SpotlightCandidate;
  candidate: SpotlightCandidate;
  question: number;
  onReturn: () => void;
  onOpenFull: () => void;
}) {
  const { st, sq } = useSpotlightI18n();
  const videoRef = useRef<HTMLVideoElement>(null);
  return (
    <div className="h-full overflow-y-auto bg-geo-canvas" data-testid="quick-compare">
      <div className="border-b border-geo-line bg-geo-blue p-5 text-geo-on-dark">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em]"><GitCompareArrows className="h-4 w-4" />{st("compare.title")}</div>
        <h3 className="mt-2 font-display text-2xl font-semibold">{candidate.name}</h3>
        <p className="mt-1 text-xs text-geo-on-dark/85">{st("dashboard.candidateId", { id: candidate.id })} · {st("compare.same")}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={onReturn} className="flex items-center gap-2 rounded-lg bg-card px-3 py-2 text-xs font-semibold text-geo-blue"><ArrowLeft className="h-3.5 w-3.5" />{st("compare.return", { id: original.id })}</button>
          <button onClick={onOpenFull} className="flex items-center gap-2 rounded-lg border border-geo-on-dark/25 px-3 py-2 text-xs font-semibold hover:bg-geo-on-dark/10">{st("compare.openFull")}<ArrowUpRight className="h-3.5 w-3.5" /></button>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 rounded-lg border border-geo-blue/20 bg-geo-blue/5 px-3 py-2 text-xs text-geo-blue"><ShieldCheck className="h-3.5 w-3.5" />{st("compare.readOnly")}</div>
        <section className="mt-4" data-testid="compare-active-question">
          <p className="text-xs font-bold uppercase tracking-wider text-geo-blue">{st("video.selectedQuestion", { number: question })}</p>
          <h3 className="mt-1.5 text-base font-semibold leading-6 text-geo-ink">{sq(question, candidate.questionVersion)}</h3>
          <p className="mt-1.5 text-[11px] text-geo-muted">{st("video.questionVersion", { version: candidate.questionVersion })}</p>
        </section>
        <div className="mt-3 overflow-hidden rounded-xl bg-geo-midnight"><video ref={videoRef} src={spotlightVideoFor(question)} controls playsInline className="aspect-video w-full object-cover" /></div>
        <div className="mt-4 rounded-xl border border-geo-line bg-card p-4"><h4 className="text-xs font-semibold text-geo-ink">{st("video.transcript")}</h4><div className="mt-3 space-y-3">{transcriptFor(candidate.id, question).map((segment) => <button key={`${segment.time}-${segment.text}`} onClick={() => { if (videoRef.current) { videoRef.current.currentTime = segment.time; void videoRef.current.play(); } }} className="flex w-full gap-3 text-left"><span className="shrink-0 rounded bg-geo-blue/10 px-2 py-1 font-mono text-xs text-geo-blue">{formatTimestamp(segment.time)}</span><span className="text-xs leading-5 text-geo-muted">{segment.text}</span></button>)}</div></div>
      </div>
    </div>
  );
}
