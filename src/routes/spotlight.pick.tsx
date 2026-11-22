import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, CheckCircle2, Play, UserCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { SpotlightHeader } from "@/components/spotlight/SpotlightHeader";
import { spotlightVideoFor } from "@/lib/spotlight";
import { useSpotlightI18n } from "@/lib/spotlight-i18n";
import { useSpotlightStore } from "@/lib/spotlight-store";

export const Route = createFileRoute("/spotlight/pick")({
  component: CandidatePickPage,
  head: () => ({
    meta: [
      { title: "Choose your Candidate’s Pick · G’intern Spotlight" },
      { name: "description", content: "Replay four fictional assessment responses and choose the response that best represents you." },
      { property: "og:title", content: "Choose your Candidate’s Pick · G’intern Spotlight" },
      { property: "og:description", content: "A simple applicant-side response selection experience." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

function CandidatePickPage() {
  const { st, sq } = useSpotlightI18n();
  const { candidates, updateCandidate } = useSpotlightStore();
  const candidate = candidates.find((item) => item.id === "014") ?? candidates[0];
  const [selected, setSelected] = useState(candidate?.choiceQ ?? null);
  const [confirmed, setConfirmed] = useState(false);
  if (!candidate) return null;

  const confirm = () => {
    if (!selected) return;
    updateCandidate(candidate.id, { choiceQ: selected });
    setConfirmed(true);
    toast.success(st("pick.done"));
  };

  return <div data-testid="candidate-pick-page" className="min-h-screen bg-geo-canvas font-spotlight text-geo-ink"><SpotlightHeader applicant /><main className="mx-auto max-w-6xl px-5 py-10 lg:px-8">
    <Link to="/spotlight" className="inline-flex items-center gap-2 text-xs font-semibold text-geo-blue hover:underline"><ArrowLeft className="h-3.5 w-3.5" />{st("pick.back")}</Link>
    <div className="mt-6 max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-geo-orange">{st("pick.eyebrow")}</p><h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em]">{st("pick.title")}</h1><p className="mt-4 text-sm leading-6 text-geo-muted">{st("pick.subtitle")}</p></div>
    {confirmed && <div className="mt-6 flex items-start gap-3 rounded-xl border border-geo-blue/25 bg-geo-blue/5 p-4"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-geo-blue" /><div><h2 className="text-sm font-semibold text-geo-blue">{st("pick.confirmed")}</h2><p className="mt-1 text-xs leading-5 text-geo-muted">{st("pick.confirmedText")}</p></div></div>}
    <div className="mt-8 grid gap-5 md:grid-cols-2">{[1, 2, 3, 4].map((question) => {
      const active = selected === question;
      return <article key={question} className={`overflow-hidden rounded-2xl border bg-card transition ${active ? "border-geo-blue shadow-lg shadow-geo-blue/10 ring-2 ring-geo-blue/10" : "border-geo-line"}`}>
        <div className="relative bg-geo-midnight"><video src={spotlightVideoFor(question)} controls playsInline preload="none" className="aspect-video w-full object-cover" /><span className="absolute left-3 top-3 rounded-full bg-geo-midnight/85 px-2.5 py-1 text-xs font-semibold text-geo-on-dark">Q{question}</span></div>
        <div className="p-5"><div className="flex items-start justify-between gap-3"><h2 className="text-sm font-semibold leading-5 text-geo-ink">{sq(question, candidate.questionVersion)}</h2>{active && <span className="flex shrink-0 items-center gap-1 rounded-full bg-geo-blue px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-geo-on-dark"><UserCheck className="h-3 w-3" />{st("pick.selected")}</span>}</div><button onClick={() => { setSelected(question); setConfirmed(false); }} className={`mt-5 flex w-full items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-semibold transition ${active ? "border-geo-blue bg-geo-blue/10 text-geo-blue" : "border-geo-line text-geo-ink hover:border-geo-blue"}`}>{active ? <Check className="h-4 w-4" /> : <Play className="h-4 w-4" />}{active ? st("pick.selected") : st("pick.choose")}</button></div>
      </article>;
    })}</div>
    <div className="sticky bottom-4 mt-8 flex flex-col items-center justify-between gap-3 rounded-2xl border border-geo-line bg-card p-4 shadow-xl sm:flex-row"><p className="text-xs leading-5 text-geo-muted">{st("pick.change")}</p><button onClick={confirm} disabled={!selected} className="w-full rounded-lg bg-geo-orange px-5 py-3 text-sm font-semibold text-geo-on-dark disabled:opacity-40 sm:w-auto">{st("pick.confirm")}</button></div>
  </main></div>;
}
