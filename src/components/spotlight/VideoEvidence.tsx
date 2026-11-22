import { useEffect, useRef, useState } from "react";
import { Check, ChevronRight, CircleHelp, ListVideo, Play, Sparkles, UserCheck } from "lucide-react";
import { formatTimestamp, spotlightVideoFor, transcriptFor, type SpotlightCandidate } from "@/lib/spotlight";
import { useSpotlightI18n } from "@/lib/spotlight-i18n";
import { CommonResponseThemes } from "./CommonResponseThemes";

export function VideoEvidence({ candidate, onQuickCompare }: { candidate: SpotlightCandidate; onQuickCompare: (id: string, question: number) => void }) {
  const { st, sq } = useSpotlightI18n();
  const initialQuestion = candidate.suggestedQ ?? candidate.choiceQ ?? 1;
  const [question, setQuestion] = useState(initialQuestion);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [speed, setSpeed] = useState("1");
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setQuestion(candidate.suggestedQ ?? candidate.choiceQ ?? 1);
    setShowTranscript(false);
    setShowAnalysis(false);
  }, [candidate.id, candidate.suggestedQ, candidate.choiceQ]);

  const seek = (time: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = time;
    void videoRef.current.play();
  };
  const isSpotPick = candidate.suggestedQ === question;
  const isCandidatePick = candidate.choiceQ === question;
  const playlistQuestions = Array.from(new Set([candidate.suggestedQ, candidate.choiceQ, 1, 2, 3, 4].filter((value): value is number => value !== null)));

  return (
    <div className="relative h-full min-h-0 bg-geo-canvas">
      <div className="h-full overflow-y-auto p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {isSpotPick && <span className="flex items-center gap-1.5 rounded-full bg-geo-orange px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-geo-on-dark"><Sparkles className="h-3 w-3" />{st("video.spotPick")}</span>}
            {isCandidatePick && <span className="flex items-center gap-1.5 rounded-full bg-geo-blue px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-geo-on-dark"><UserCheck className="h-3 w-3" />{st("video.candidatePick")}</span>}
            {!isSpotPick && !isCandidatePick && <span className="rounded-full border border-geo-line bg-card px-2.5 py-1 text-[10px] font-semibold text-geo-muted">Q{question}</span>}
          </div>
          <button onClick={() => setShowTranscript((value) => !value)} className="text-[11px] font-semibold text-geo-blue hover:underline">{showTranscript ? st("video.hideTranscript") : st("video.transcript")}</button>
        </div>

        <div className="mt-3 overflow-hidden rounded-xl bg-geo-midnight shadow-lg shadow-geo-midnight/10">
          <video key={question} data-testid="persistent-player" ref={videoRef} src={spotlightVideoFor(question)} controls playsInline loop preload="metadata" className="aspect-video w-full object-cover" onLoadedMetadata={(event) => { event.currentTarget.playbackRate = Number(speed); }} />
          <div className="flex items-center justify-between gap-3 border-t border-geo-on-dark/10 px-3 py-2 text-geo-on-dark">
            <span className="flex items-center gap-1.5 text-[10px] text-geo-on-dark/50"><Play className="h-3 w-3" />Q{question} · {st("dashboard.video")}</span>
            <label className="flex items-center gap-2 text-[10px] text-geo-on-dark/60">{st("video.speed")}<select value={speed} onChange={(event) => { setSpeed(event.target.value); if (videoRef.current) videoRef.current.playbackRate = Number(event.target.value); }} className="rounded border border-geo-on-dark/15 bg-geo-midnight px-1.5 py-1 text-geo-on-dark"><option value="0.75">0.75×</option><option value="1">1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></label>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-geo-line bg-card p-4" data-testid="active-question">
          <div className="flex items-center justify-between gap-3"><p className="text-[10px] font-bold uppercase tracking-[0.14em] text-geo-blue">{st("video.selectedQuestion", { number: question })}</p><span className="text-[9px] text-geo-muted">{st("dashboard.candidateId", { id: candidate.id })}</span></div>
          <p className="mt-2 text-sm font-medium leading-6 text-geo-ink">{sq(question)}</p>
          <p className="mt-3 text-[10px] text-geo-muted">{st("video.questionVersion", { version: candidate.questionVersion })}</p>
        </div>

        {showTranscript && <div className="mt-3 rounded-xl border border-geo-line bg-card p-4"><h4 className="text-xs font-semibold text-geo-ink">{st("video.transcript")}</h4><div className="mt-3 space-y-3">{transcriptFor(candidate.id, question).map((segment) => <button key={`${segment.time}-${segment.text}`} onClick={() => seek(segment.time)} className="group flex w-full gap-3 text-left"><span className="shrink-0 rounded bg-geo-blue/10 px-2 py-1 font-mono text-[10px] text-geo-blue group-hover:bg-geo-blue group-hover:text-geo-on-dark">{formatTimestamp(segment.time)}</span><span className="text-xs leading-5 text-geo-muted group-hover:text-geo-ink">{segment.text}</span></button>)}</div></div>}

        {isSpotPick ? <div className="mt-4 overflow-hidden rounded-xl border border-geo-orange/25 bg-card">
          <div className="bg-geo-orange/10 p-4"><div className="flex items-center gap-2 text-geo-orange"><CircleHelp className="h-4 w-4" /><h4 className="text-xs font-semibold">{st("video.why")}</h4></div><p className="mt-2 text-xs leading-5 text-geo-muted">{st("video.spotSummary")}</p></div>
          <div className="flex flex-wrap items-center justify-between gap-3 p-4"><div><p className="text-[10px] font-medium text-geo-ink">{st("video.demo")}</p><p className="mt-1 text-[9px] text-geo-muted">{candidate.cohort}</p></div><button aria-expanded={showAnalysis} onClick={() => setShowAnalysis((value) => !value)} className="flex items-center gap-2 rounded-lg bg-geo-blue px-3 py-2 text-[11px] font-semibold text-geo-on-dark hover:bg-geo-blue-dark">{showAnalysis ? st("analysis.hide") : st("video.explore")}<ChevronRight className={`h-3.5 w-3.5 transition ${showAnalysis ? "rotate-90" : ""}`} /></button></div>
        </div> : candidate.suggestedQ === null && <div className="mt-4 rounded-xl border border-geo-line bg-card p-4 text-xs leading-5 text-geo-muted">{st("video.noSpot")}</div>}

        {showAnalysis && isSpotPick && <CommonResponseThemes candidate={candidate} onClose={() => setShowAnalysis(false)} onQuickCompare={onQuickCompare} />}

        <div className="mt-4 rounded-xl border border-geo-line bg-card p-3">
          <h4 className="flex items-center gap-2 px-1 text-xs font-semibold text-geo-ink"><ListVideo className="h-4 w-4 text-geo-blue" />{st("video.playlist")}</h4>
          {candidate.choiceQ === null && <p className="mt-2 rounded-lg bg-geo-canvas p-2 text-[10px] text-geo-muted">{st("video.candidatePickUnavailable")}</p>}
          <div className="mt-2 space-y-1.5">{playlistQuestions.map((number) => {
            const selected = number === question;
            return <button key={number} onClick={() => { setQuestion(number); setShowAnalysis(false); }} className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left transition ${selected ? "border-geo-blue bg-geo-blue/5" : "border-transparent hover:border-geo-line hover:bg-geo-canvas"}`}>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${selected ? "bg-geo-blue text-geo-on-dark" : "bg-geo-canvas text-geo-muted"}`}>Q{number}</span>
              <span className="min-w-0 flex-1"><span className="block truncate text-xs font-medium text-geo-ink">{sq(number)}</span><span className="mt-1 flex flex-wrap gap-2 text-[9px] text-geo-muted">{candidate.suggestedQ === number && <span className="font-semibold text-geo-orange">{st("video.spotPick")}</span>}{candidate.choiceQ === number && <span className="font-semibold text-geo-blue">{st("video.candidatePick")}</span>}{candidate.choiceQ !== number && candidate.suggestedQ !== number && <span>{st("dashboard.video")}</span>}</span></span>
              {selected && <Check className="h-4 w-4 shrink-0 text-geo-blue" />}
            </button>;
          })}</div>
        </div>
      </div>
    </div>
  );
}
