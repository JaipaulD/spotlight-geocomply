import { useEffect, useState } from "react";
import { CalendarDays, Check, ChevronDown, FileWarning, MessageSquarePlus, Plus, RotateCcw, Tag, X } from "lucide-react";
import { toast } from "sonner";
import { Stars } from "@/components/gintern/Stars";
import { useI18n } from "@/lib/i18n";
import { STAGES, STATUSES, type Stage } from "@/lib/candidates";
import type { SpotlightCandidate } from "@/lib/spotlight";
import { useSpotlightI18n } from "@/lib/spotlight-i18n";
import { useSpotlightStore } from "@/lib/spotlight-store";

const STAGE_VALUES: Stage[] = ["Applied", "Screened", "Longlist", "HM Review", "1st Interview", "Offer"];
const AVAILABLE_TAGS = ["HM Pick", "Needs Review", "ETP Pick", "Integrity Flag"];

export function EvaluationColumn({ candidate }: { candidate: SpotlightCandidate }) {
  const { t, status, stage, tag, date } = useI18n();
  const { st } = useSpotlightI18n();
  const { updateCandidate, resetDemo } = useSpotlightStore();
  const [note, setNote] = useState("");
  const [customTag, setCustomTag] = useState("");
  const [feedbackType, setFeedbackType] = useState("");
  const [feedback, setFeedback] = useState("");
  const [confirmReject, setConfirmReject] = useState(false);
  const [openSection, setOpenSection] = useState<"scores" | "details" | "integrity" | null>("scores");

  useEffect(() => { setNote(""); setConfirmReject(false); setOpenSection("scores"); }, [candidate.id]);
  const patch = (value: Partial<SpotlightCandidate>) => updateCandidate(candidate.id, value);
  const toggleTag = (tag: string) => patch({ tags: candidate.tags.includes(tag) ? candidate.tags.filter((item) => item !== tag) : [...candidate.tags, tag] });
  const saveNote = () => {
    if (!note.trim()) return;
    patch({ notes: "", noteHistory: [...candidate.noteHistory, { id: `${candidate.id}-${Date.now()}`, author: "JD", timestamp: new Date().toLocaleString(), text: note.trim() }] });
    setNote("");
    toast.success(t("panel.noteSaved"));
  };
  const moveNext = () => {
    const index = STAGE_VALUES.indexOf(candidate.stage);
    const next = STAGE_VALUES[Math.min(STAGE_VALUES.length - 1, index + 1)] ?? "HM Review";
    patch({ stage: next, status: "Shortlisted" });
    toast.success(st("eval.stageUpdated"));
  };
  const addCustomTag = () => {
    const value = customTag.trim();
    if (value && !candidate.tags.includes(value)) patch({ tags: [...candidate.tags, value] });
    setCustomTag("");
  };

  return (
    <div className="h-full overflow-y-auto bg-card p-4" data-testid="evaluation-column">
      <section className="rounded-xl border border-geo-line p-4">
        <div className="flex items-center justify-between"><div><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-geo-muted">{t("panel.overallPerformance")}</p><div className="mt-1 font-display text-4xl font-semibold text-geo-blue">{candidate.overall}<span className="text-base text-geo-muted">%</span></div></div><Stars value={candidate.rating} onChange={(rating) => patch({ rating })} /></div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-geo-muted">{t("dashboard.status")}<select value={candidate.status} onChange={(event) => patch({ status: event.target.value as SpotlightCandidate["status"] })} className="mt-1.5 block w-full rounded-lg border border-geo-line bg-card px-2 py-2 text-xs font-normal normal-case tracking-normal text-geo-ink outline-none focus:border-geo-blue">{STATUSES.map((value) => <option key={value} value={value}>{status(value)}</option>)}</select></label>
          <label className="text-[10px] font-semibold uppercase tracking-wider text-geo-muted">{t("panel.leverStage")}<select value={candidate.stage} onChange={(event) => patch({ stage: event.target.value as Stage })} className="mt-1.5 block w-full rounded-lg border border-geo-line bg-card px-2 py-2 text-xs font-normal normal-case tracking-normal text-geo-ink outline-none focus:border-geo-blue">{STAGES.map((value) => <option key={value} value={value}>{stage(value)}</option>)}</select></label>
        </div>
      </section>

      <EvalDisclosure title={st("eval.scores")} open={openSection === "scores"} onClick={() => setOpenSection(openSection === "scores" ? null : "scores")}>
        <ScoreLine label={t("dashboard.cognitive")} value={candidate.cognitive} /><ScoreLine label={t("dashboard.knowledge")} value={candidate.knowledge} />
        <div className="mt-3 grid grid-cols-4 gap-1">{[1, 2, 3, 4].map((question) => <div key={question} className="rounded-md bg-geo-canvas p-2 text-center"><p className="text-[9px] text-geo-muted">Q{question}</p><p className="mt-0.5 text-xs font-semibold text-geo-ink">{Math.min(100, candidate.overall + ((question * 3) % 9) - 4)}%</p></div>)}</div>
      </EvalDisclosure>
      <EvalDisclosure title={st("eval.details")} open={openSection === "details"} onClick={() => setOpenSection(openSection === "details" ? null : "details")}>
        <dl className="space-y-2 text-[11px]"><Detail label={st("dashboard.candidateId", { id: candidate.id })} value={candidate.stream} /><Detail label={t("panel.dateCompleted")} value={date(candidate.date)} /><Detail label={t("panel.leverStage")} value={stage(candidate.stage)} /><Detail label={st("eval.cohort")} value={candidate.cohort} /><Detail label="Question version" value={candidate.questionVersion} /></dl>
      </EvalDisclosure>
      <EvalDisclosure title={st("eval.integrity")} open={openSection === "integrity"} onClick={() => setOpenSection(openSection === "integrity" ? null : "integrity")}>
        <div className="flex gap-2 text-[11px] leading-5 text-geo-muted"><FileWarning className="mt-0.5 h-4 w-4 shrink-0 text-geo-orange" />{candidate.integrity}</div><div className="mt-3 grid grid-cols-3 gap-2 text-center"><IntegrityStat label={st("eval.tabs")} value={candidate.tabSwitches} /><IntegrityStat label={st("eval.fullscreen")} value={candidate.fullscreenExits} /><IntegrityStat label={st("eval.events")} value={candidate.loggedEvents} /></div>
      </EvalDisclosure>

      <section className="mt-4">
        <h3 className="text-xs font-semibold text-geo-ink">{t("panel.notes")}</h3>
        <textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder={t("panel.notesPlaceholder")} className="mt-2 min-h-20 w-full resize-none rounded-lg border border-geo-line bg-geo-canvas p-3 text-xs leading-5 outline-none placeholder:text-geo-muted focus:border-geo-blue" />
        <button onClick={saveNote} disabled={!note.trim()} className="mt-2 flex items-center gap-1.5 rounded-lg bg-geo-blue px-3 py-2 text-[11px] font-semibold text-geo-on-dark disabled:opacity-40"><MessageSquarePlus className="h-3.5 w-3.5" />{t("panel.saveNote")}</button>
        {candidate.noteHistory.length > 0 && <div className="mt-4 space-y-2"><h4 className="text-[10px] font-semibold uppercase tracking-wider text-geo-muted">{st("eval.savedNotes")}</h4>{candidate.noteHistory.map((entry) => <div key={entry.id} className="rounded-lg bg-geo-canvas p-3"><p className="text-[11px] leading-5 text-geo-ink">{entry.text}</p><p className="mt-2 text-[9px] text-geo-muted">{entry.author} · {entry.timestamp}</p></div>)}</div>}
      </section>

      <section className="mt-5 border-t border-geo-line pt-4">
        <h3 className="flex items-center gap-1.5 text-xs font-semibold text-geo-ink"><Tag className="h-3.5 w-3.5 text-geo-blue" />{t("panel.tags")}</h3>
        <div className="mt-2 flex flex-wrap gap-1.5">{AVAILABLE_TAGS.map((tagName) => <button key={tagName} onClick={() => toggleTag(tagName)} className={`rounded-full border px-2 py-1 text-[10px] ${candidate.tags.includes(tagName) ? "border-geo-blue bg-geo-blue/10 text-geo-blue" : "border-geo-line text-geo-muted"}`}>{tag(tagName)}</button>)}{candidate.tags.filter((tag) => !AVAILABLE_TAGS.includes(tag)).map((tag) => <button key={tag} onClick={() => toggleTag(tag)} className="flex items-center gap-1 rounded-full border border-geo-blue bg-geo-blue/10 px-2 py-1 text-[10px] text-geo-blue">{tag}<X className="h-2.5 w-2.5" /></button>)}</div>
        <div className="mt-2 flex gap-1"><input value={customTag} onChange={(event) => setCustomTag(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") addCustomTag(); }} placeholder={st("eval.customTag")} className="min-w-0 flex-1 rounded-lg border border-geo-line px-2.5 py-2 text-[11px] outline-none focus:border-geo-blue" /><button onClick={addCustomTag} aria-label={st("eval.addTag")} className="rounded-lg border border-geo-line px-2 text-geo-blue"><Plus className="h-3.5 w-3.5" /></button></div>
      </section>

      <section className="mt-5 border-t border-geo-line pt-4">
        <h3 className="text-xs font-semibold text-geo-ink">{st("eval.feedback")}</h3>
        <select value={feedbackType} onChange={(event) => setFeedbackType(event.target.value)} className="mt-2 w-full rounded-lg border border-geo-line bg-card px-2.5 py-2 text-[11px]"><option value="">Type</option><option value="interview">Interview</option><option value="review">Review</option></select>
        <textarea value={feedback} onChange={(event) => setFeedback(event.target.value)} className="mt-2 min-h-16 w-full rounded-lg border border-geo-line p-2.5 text-[11px]" />
        <button onClick={() => { if (!feedback.trim()) return; setFeedback(""); setFeedbackType(""); toast.success(st("eval.simulated")); }} className="rounded-lg border border-geo-blue px-3 py-2 text-[11px] font-semibold text-geo-blue">{st("eval.submitFeedback")}</button>
        <p className="mt-2 text-[9px] leading-4 text-geo-muted">{st("eval.simulated")}</p>
      </section>

      <section className="mt-5 border-t border-geo-line pt-4">
        <h3 className="text-xs font-semibold text-geo-ink">{st("eval.actions")}</h3>
        <div className="mt-2 grid grid-cols-2 gap-2"><button onClick={moveNext} className="rounded-lg bg-geo-blue px-2 py-2 text-[11px] font-semibold text-geo-on-dark">{st("eval.moveNext")}</button><button onClick={() => { patch({ status: "Shortlisted" }); toast.success(st("eval.statusUpdated")); }} className="rounded-lg border border-geo-line px-2 py-2 text-[11px] font-semibold text-geo-ink">{st("eval.shortlist")}</button><button onClick={() => { patch({ stage: "1st Interview", status: "Reviewed" }); toast.success(st("eval.stageUpdated")); }} className="rounded-lg border border-geo-line px-2 py-2 text-[11px] font-semibold text-geo-ink">{st("eval.interview")}</button><button onClick={() => { patch({ stage: "Offer", status: "Reviewed" }); toast.success(st("eval.stageUpdated")); }} className="rounded-lg border border-geo-line px-2 py-2 text-[11px] font-semibold text-geo-ink">{st("eval.offer")}</button></div>
        {!confirmReject ? <button onClick={() => setConfirmReject(true)} className="mt-2 w-full rounded-lg border border-destructive/30 px-2 py-2 text-[11px] font-semibold text-destructive">{t("panel.reject")}</button> : <div className="mt-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3"><h4 className="text-xs font-semibold text-destructive">{st("eval.rejectTitle")}</h4><p className="mt-1 text-[10px] leading-4 text-geo-muted">{st("eval.rejectText")}</p><div className="mt-3 flex gap-2"><button onClick={() => { patch({ status: "Rejected" }); setConfirmReject(false); toast.success(st("eval.statusUpdated")); }} className="rounded-md bg-destructive px-2.5 py-1.5 text-[10px] font-semibold text-destructive-foreground">{st("eval.confirmReject")}</button><button onClick={() => setConfirmReject(false)} className="rounded-md border border-geo-line px-2.5 py-1.5 text-[10px]">{st("eval.cancel")}</button></div></div>}
      </section>
      <button onClick={() => { resetDemo(); toast.success(st("eval.resetDone")); }} className="mt-5 flex items-center gap-1.5 text-[10px] text-geo-muted hover:text-geo-blue"><RotateCcw className="h-3 w-3" />{st("eval.reset")}</button>
    </div>
  );
}

function EvalDisclosure({ title, open, onClick, children }: { title: string; open: boolean; onClick: () => void; children: React.ReactNode }) {
  return <section className="mt-3 rounded-xl border border-geo-line"><button onClick={onClick} className="flex w-full items-center justify-between px-3 py-3 text-xs font-semibold text-geo-ink">{title}<ChevronDown className={`h-3.5 w-3.5 transition ${open ? "rotate-180" : ""}`} /></button>{open && <div className="border-t border-geo-line p-3">{children}</div>}</section>;
}
function ScoreLine({ label, value }: { label: string; value: number }) { return <div className="mb-2 flex items-center justify-between text-[11px]"><span className="text-geo-muted">{label}</span><span className="font-semibold text-geo-ink">{value}%</span></div>; }
function Detail({ label, value }: { label: string; value: string }) { return <div><dt className="text-geo-muted">{label}</dt><dd className="mt-0.5 font-medium text-geo-ink">{value}</dd></div>; }
function IntegrityStat({ label, value }: { label: string; value: number }) { return <div className="rounded-md bg-geo-canvas p-2"><CalendarDays className="mx-auto h-3 w-3 text-geo-blue" /><p className="mt-1 text-sm font-semibold text-geo-ink">{value}</p><p className="text-[8px] leading-3 text-geo-muted">{label}</p></div>; }
