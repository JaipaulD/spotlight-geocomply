import { ChevronDown, Info, Play, Sparkles, UserCheck } from "lucide-react";
import { useState } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { getHighlights, type Candidate } from "@/lib/candidates";
import { useI18n } from "@/lib/i18n";

export function ChoiceLabel() {
  const { t } = useI18n();
  return <span className="inline-flex items-center gap-1 rounded-full border border-signal-choice/20 bg-signal-choice-soft px-2.5 py-1 text-[11px] font-bold text-signal-choice"><UserCheck className="h-3 w-3" />{t("signal.choice")}</span>;
}

export function SuggestedLabel({ short }: { short?: boolean }) {
  const { t } = useI18n();
  return <span className="inline-flex items-center gap-1 rounded-full border border-signal-ai/20 bg-signal-ai-soft px-2.5 py-1 text-[11px] font-bold text-signal-ai"><Sparkles className="h-3 w-3" />{t(short ? "signal.suggestedShort" : "signal.suggested")}</span>;
}

export function AiInfo() {
  const { t } = useI18n();
  return (
    <Tooltip>
      <TooltipTrigger aria-label={t("signal.infoLabel")} className="text-signal-ai"><Info className="h-3.5 w-3.5" /></TooltipTrigger>
      <TooltipContent className="max-w-xs text-xs leading-relaxed">{t("signal.tooltip")}</TooltipContent>
    </Tooltip>
  );
}

export function SignalDiscovery({ c, onPlay }: { c: Candidate; onPlay: (q: number) => void }) {
  const { t, question } = useI18n();
  const highlights = getHighlights(c);
  const [how, setHow] = useState(false);
  return (
    <section className="rounded-2xl border bg-card p-5 shadow-sm">
      <div className="flex items-start gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-signal-ai-soft text-signal-ai"><Sparkles className="h-4 w-4" /></span>
        <div><h3 className="font-extrabold tracking-tight">{t("signal.title")}</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">{t("signal.subtitle")}</p></div>
      </div>
      <div className={`mt-4 grid gap-3 ${highlights.length > 1 ? "xl:grid-cols-2" : ""}`}>
        {highlights.map((highlight) => {
          const both = highlight.choice && highlight.suggested;
          return (
            <div key={highlight.q} className="rounded-xl border bg-background p-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {highlight.choice && <ChoiceLabel />}
                {highlight.suggested && <SuggestedLabel short />}
                {highlight.suggested && <AiInfo />}
              </div>
              <div className="mt-3 flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-foreground text-xs font-extrabold text-background">Q{highlight.q}</span>
                <div className="min-w-0"><p className="text-sm font-bold">{t("video.question", { number: highlight.q })}</p><p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">{question(highlight.q)}</p></div>
              </div>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">{both ? t("signal.both") : highlight.choice ? t("signal.choiceDescription") : t("signal.suggestedDescription")}</p>
              {highlight.suggested && <p className="mt-2 text-[10px] font-bold uppercase tracking-wide text-signal-ai">{t("signal.ai")}</p>}
              <button onClick={() => onPlay(highlight.q)} className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-2 text-xs font-bold text-primary-foreground transition hover:bg-brand/90"><Play className="h-3.5 w-3.5 fill-current" />{t("signal.play")}</button>
            </div>
          );
        })}
        {c.suggestedQ === null && <div className="rounded-xl border border-dashed p-4 text-xs leading-5 text-muted-foreground"><div className="mb-1.5 flex items-center gap-1.5 font-bold text-foreground"><Sparkles className="h-3.5 w-3.5 text-signal-ai" />{t("signal.none")}<AiInfo /></div>{t("signal.noneDescription")}</div>}
      </div>
      <button onClick={() => setHow(!how)} className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition hover:text-foreground">{t("signal.how")}<ChevronDown className={`h-3.5 w-3.5 transition ${how ? "rotate-180" : ""}`} /></button>
      {how && <ol className="mt-3 list-decimal space-y-1.5 border-t pt-3 pl-5 text-xs leading-5 text-muted-foreground">{[1, 2, 3, 4, 5, 6].map((step) => <li key={step}>{t(`signal.step${step}` as Parameters<ReturnType<typeof useI18n>["t"]>[0])}</li>)}</ol>}
    </section>
  );
}
