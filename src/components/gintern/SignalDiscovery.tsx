import { Info, Play, Sparkles, UserCheck, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { DURATIONS, QUESTIONS, getHighlights, videoFor, type Candidate } from "@/lib/candidates";

export const TOOLTIP =
  "Signal Discovery compares the meaning of responses to the same question, identifies relevant answers with differentiated content, and surfaces one response for closer review. It does not evaluate candidate quality, predict job performance, or make hiring decisions.";

export function ChoiceLabel() {
  return <span className="inline-flex items-center gap-1 rounded-full border border-signal-choice/30 bg-signal-choice-soft px-2 py-0.5 text-[11px] font-semibold text-signal-choice"><UserCheck className="h-3 w-3" />Candidate's Choice</span>;
}
export function SuggestedLabel({ short }: { short?: boolean }) {
  return <span className="inline-flex items-center gap-1 rounded-full border border-signal-ai/30 bg-signal-ai-soft px-2 py-0.5 text-[11px] font-semibold text-signal-ai"><Sparkles className="h-3 w-3" />{short ? "Suggested to Review" : "Suggested Response to Review"}</span>;
}
export function AiInfo() {
  return (
    <Tooltip>
      <TooltipTrigger aria-label="How suggestions are generated" className="text-signal-ai"><Info className="h-3.5 w-3.5" /></TooltipTrigger>
      <TooltipContent className="max-w-xs text-xs leading-relaxed">{TOOLTIP}</TooltipContent>
    </Tooltip>
  );
}

export function SignalDiscovery({ c, onPlay }: { c: Candidate; onPlay: (q: number) => void }) {
  const hs = getHighlights(c);
  const [how, setHow] = useState(false);
  return (
    <section className="rounded-lg border bg-card p-4">
      <div className="mb-3 flex items-center gap-2">
        <h3 className="text-sm font-bold">Signal Discovery</h3>
        <span className="text-xs text-muted-foreground">Two starting points for review · all responses remain below</span>
      </div>
      <div className={`grid gap-3 ${hs.length > 1 ? "md:grid-cols-2" : ""}`}>
        {hs.map((h) => {
          const both = h.choice && h.suggested;
          const tone = h.suggested && !h.choice ? "border-signal-ai/30 bg-signal-ai-soft" : "border-signal-choice/30 bg-signal-choice-soft";
          return (
            <div key={h.q} className={`rounded-md border p-3 ${tone}`}>
              <div className="mb-1 flex flex-wrap items-center gap-1.5">
                {h.choice && <ChoiceLabel />}
                {h.suggested && <SuggestedLabel />}
                {h.suggested && <AiInfo />}
              </div>
              {h.suggested && <p className="text-[10px] font-medium uppercase tracking-wide text-signal-ai">AI-assisted · Response Differentiation</p>}
              <p className="mt-1 text-xs text-muted-foreground">
                {both ? "The applicant's own pick — also a response that differs in content from common answers to this question."
                  : h.choice ? "The response this applicant selected as best representing them."
                  : "A relevant response that differs in content from common answers to the same question."}
              </p>
              <div className="mt-2 flex gap-3">
                <button onClick={() => onPlay(h.q)} className="relative h-16 w-28 shrink-0 overflow-hidden rounded bg-foreground">
                  <video src={videoFor(h.q - 1)} muted preload="metadata" className="h-full w-full object-cover opacity-80" />
                  <Play className="absolute inset-0 m-auto h-6 w-6 fill-background text-background" />
                  <span className="absolute bottom-1 right-1 rounded bg-foreground/80 px-1 text-[10px] text-background">{DURATIONS[h.q - 1]}</span>
                </button>
                <div className="min-w-0">
                  <p className="text-xs font-semibold">Question {h.q}</p>
                  <p className="line-clamp-2 text-xs text-muted-foreground">{QUESTIONS[h.q - 1]}</p>
                  <button onClick={() => onPlay(h.q)} className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-brand"><Play className="h-3 w-3" />Play Response</button>
                </div>
              </div>
            </div>
          );
        })}
        {c.suggestedQ === null && (
          <div className="rounded-md border border-dashed p-3 text-xs text-muted-foreground">
            <div className="mb-1 flex items-center gap-1.5 font-semibold text-signal-ai"><Sparkles className="h-3 w-3" />No suggestion available <AiInfo /></div>
            Not enough comparable responses in this recruitment stream yet to identify a differentiated answer. Review all responses below as usual.
          </div>
        )}
      </div>
      <button onClick={() => setHow(!how)} className="mt-3 flex items-center gap-1 text-xs font-medium text-muted-foreground">
        How it works <ChevronDown className={`h-3 w-3 transition ${how ? "rotate-180" : ""}`} />
      </button>
      {how && (
        <ol className="mt-2 list-decimal space-y-0.5 pl-5 text-xs text-muted-foreground">
          <li>Transcribe each video response's audio.</li>
          <li>Compare answers to the same question within the same recruitment stream.</li>
          <li>Measure semantic differentiation — not speaking style, appearance, accent, or production quality.</li>
          <li>Check that differentiated responses are relevant to the question.</li>
          <li>Normalize per question so naturally varied questions aren't over-prioritized.</li>
          <li>Surface one potentially informative response per applicant as a starting point. No quality score, prediction, or hiring recommendation. (Simulated in this prototype.)</li>
        </ol>
      )}
    </section>
  );
}
