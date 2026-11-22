import { useEffect, useState } from "react";
import { CalendarDays, Check, ChevronDown, ExternalLink, FileWarning, Mail, MapPin, MessageSquarePlus, Phone, Plus, RotateCcw, Tag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Stars } from "@/components/spotlight/Stars";
import { useI18n } from "@/lib/i18n";
import { STAGES, STATUSES, type Stage } from "@/lib/candidates";
import type { LeverFeedbackEntry, SpotlightCandidate } from "@/lib/spotlight";
import { useSpotlightI18n } from "@/lib/spotlight-i18n";
import { useSpotlightStore } from "@/lib/spotlight-store";
import { availableSpotlightTags } from "@/lib/spotlight-dashboard";

type Section = "scores" | "details" | "contact" | "answers" | "integrity" | "feedback" | null;

export function EvaluationColumn({ candidate, onDeleted }: { candidate: SpotlightCandidate; onDeleted: () => void }) {
  const { t, status, stage, tag, date } = useI18n();
  const { st } = useSpotlightI18n();
  const { candidates, customTags, updateCandidate, setCandidateStage, setCandidateStatus, addCustomTag, deleteCandidate, resetDemo } = useSpotlightStore();
  const [note, setNote] = useState(candidate.notes);
  const [customTag, setCustomTag] = useState("");
  const [feedbackType, setFeedbackType] = useState<LeverFeedbackEntry["type"]>("Review");
  const [feedback, setFeedback] = useState("");
  const [confirmReject, setConfirmReject] = useState(false);
  const [adminConfirm, setAdminConfirm] = useState<"delete" | "reset" | null>(null);
  const [openSection, setOpenSection] = useState<Section>("scores");

  useEffect(() => {
    setNote(candidate.notes);
    setFeedback("");
    setConfirmReject(false);
    setAdminConfirm(null);
    setOpenSection("scores");
  }, [candidate.id]);

  const patch = (value: Partial<SpotlightCandidate>) => updateCandidate(candidate.id, value);
  const toggleTag = (tagName: string) => patch({ tags: candidate.tags.includes(tagName) ? candidate.tags.filter((item) => item !== tagName) : [...candidate.tags, tagName] });
  const availableTags = availableSpotlightTags(candidates, customTags);
  const changeStage = (next: Stage) => {
    setCandidateStage(candidate.id, next);
    toast.success(st("eval.stageUpdated"));
  };
  const changeStatus = (next: SpotlightCandidate["status"]) => {
    setCandidateStatus(candidate.id, next);
    toast.success(st("eval.statusUpdated"));
  };
  const saveNote = () => {
    if (!note.trim()) return;
    patch({ notes: "", noteHistory: [...candidate.noteHistory, { id: `${candidate.id}-${Date.now()}`, author: "JD", timestamp: new Date().toLocaleString(), text: note.trim() }] });
    setNote("");
    toast.success(t("panel.noteSaved"));
  };
  const addTag = () => {
    const value = customTag.trim();
    if (!value) return;
    addCustomTag(value);
    if (!candidate.tags.some((item) => item.toLowerCase() === value.toLowerCase())) patch({ tags: [...candidate.tags, value] });
    setCustomTag("");
  };
  const saveFeedback = () => {
    if (!feedback.trim()) return;
    const entry: LeverFeedbackEntry = { id: `${candidate.id}-feedback-${Date.now()}`, type: feedbackType, author: "JD · Demo reviewer", timestamp: new Date().toLocaleString(), text: feedback.trim() };
    patch({ feedback: [...candidate.feedback, entry] });
    setFeedback("");
    toast.success(st("eval.feedbackSaved"));
  };
  const removeCandidate = () => {
    deleteCandidate(candidate.id);
    onDeleted();
    toast.success(st("eval.deleted"));
  };

  return (
    <div className="h-full overflow-y-auto bg-card" data-testid="evaluation-column">
      <div className="p-4 pb-24">
        <section className="rounded-xl border border-geo-line p-4">
          <div className="flex items-start justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-[0.14em] text-geo-muted">{t("panel.overallPerformance")}</p><div className="mt-1 font-display text-4xl font-semibold text-geo-blue">{candidate.overall}<span className="text-base text-geo-muted">%</span></div></div><div className="text-right"><Stars value={candidate.rating} onChange={(rating) => patch({ rating })} /><p className="mt-1 text-[11px] text-geo-muted">{t("dashboard.rating")}</p></div></div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <label className="text-xs font-semibold uppercase tracking-wider text-geo-muted"><span className="block min-h-8">{t("dashboard.status")}</span><select value={candidate.status} onChange={(event) => changeStatus(event.target.value as SpotlightCandidate["status"])} className="mt-1.5 block w-full rounded-lg border border-geo-line bg-card px-2 py-2 text-xs font-normal normal-case tracking-normal text-geo-ink outline-none focus:border-geo-blue">{STATUSES.map((value) => <option key={value} value={value}>{status(value)}</option>)}</select></label>
            <label className="text-xs font-semibold uppercase tracking-wider text-geo-muted"><span className="block min-h-8">{st("eval.localStage")}</span><select value={candidate.stage} onChange={(event) => changeStage(event.target.value as Stage)} className="mt-1.5 block w-full rounded-lg border border-geo-line bg-card px-2 py-2 text-xs font-normal normal-case tracking-normal text-geo-ink outline-none focus:border-geo-blue">{STAGES.map((value) => <option key={value} value={value}>{stage(value)}</option>)}</select></label>
          </div>
          <p className="mt-2 text-[11px] leading-4 text-geo-muted">{st("eval.localStageHint")}</p>
        </section>

        <section className="sticky top-0 z-20 -mx-4 mt-3 border-y border-geo-line bg-card px-4 py-3 shadow-sm" aria-label={st("eval.actions")}>
          <div className="flex items-center justify-between gap-2"><h3 className="text-xs font-semibold text-geo-ink">{st("eval.actions")}</h3><span className="text-[10px] font-medium uppercase tracking-wide text-geo-muted">{st("eval.demoOnly")}</span></div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button onClick={() => changeStage("Longlist")} className="rounded-lg bg-geo-blue px-2 py-2 text-xs font-semibold text-geo-on-dark hover:bg-geo-blue-dark">{st("eval.moveLonglist")}</button>
            <button onClick={() => changeStage("HM Review")} className="rounded-lg border border-geo-blue px-2 py-2 text-xs font-semibold text-geo-blue">{st("eval.moveHM")}</button>
            <button onClick={() => changeStage("1st Interview")} className="rounded-lg border border-geo-line px-2 py-2 text-xs font-semibold text-geo-ink">{st("eval.moveInterview")}</button>
            <button onClick={() => changeStatus("Shortlisted")} className="rounded-lg border border-geo-line px-2 py-2 text-xs font-semibold text-geo-ink">{st("eval.shortlist")}</button>
          </div>
          {!confirmReject ? <button onClick={() => setConfirmReject(true)} className="mt-2 w-full rounded-lg border border-destructive/30 px-2 py-2 text-xs font-semibold text-destructive">{t("panel.reject")}</button> : <div className="mt-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3"><h4 className="text-xs font-semibold text-destructive">{st("eval.rejectTitle")}</h4><p className="mt-1 text-xs leading-4 text-geo-muted">{st("eval.rejectText")}</p><div className="mt-3 flex gap-2"><button onClick={() => { changeStatus("Rejected"); setConfirmReject(false); }} className="rounded-md bg-destructive px-2.5 py-1.5 text-xs font-semibold text-destructive-foreground">{st("eval.confirmReject")}</button><button onClick={() => setConfirmReject(false)} className="rounded-md border border-geo-line px-2.5 py-1.5 text-xs">{st("eval.cancel")}</button></div></div>}
        </section>

        <EvalDisclosure title={st("eval.scores")} open={openSection === "scores"} onClick={() => setOpenSection(openSection === "scores" ? null : "scores")}>
          <ScoreLine label={t("dashboard.overall")} value={candidate.overall} /><ScoreLine label={t("dashboard.cognitive")} value={candidate.cognitive} /><ScoreLine label={t("dashboard.knowledge")} value={candidate.knowledge} />
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-geo-canvas p-3 text-sm text-geo-ink"><Check className="h-4 w-4 text-geo-blue" /><span>{st("dashboard.videoInterview")}: <strong>{candidate.videoSubmitted ? t("panel.videoSubmitted") : st("dashboard.notSubmitted")}</strong></span></div>
          <p className="mt-2 text-xs leading-5 text-geo-muted">{st("eval.scoreHint")}</p>
        </EvalDisclosure>

        <EvalDisclosure title={st("eval.details")} open={openSection === "details"} onClick={() => setOpenSection(openSection === "details" ? null : "details")}>
          <dl className="space-y-3 text-sm"><Detail label={t("dashboard.candidate")} value={candidate.name} /><Detail label={st("eval.candidateId")} value={`#${candidate.id}`} /><Detail label={t("panel.dateCompleted")} value={date(candidate.date)} /><Detail label={t("panel.stream")} value={candidate.stream} /><Detail label={t("panel.appliedTo")} value={candidate.posting} /><Detail label={st("eval.localStage")} value={stage(candidate.stage)} /><Detail label={t("panel.leverStage")} value={`${stage(candidate.stage)} · ${st("eval.demoSnapshot")}`} /><Detail label={st("eval.cohort")} value={candidate.cohort} /><Detail label={st("eval.questionVersion")} value={candidate.questionVersion} /></dl>
        </EvalDisclosure>

        <EvalDisclosure title={`${t("panel.contact")} · ${st("eval.demoSnapshot")}`} open={openSection === "contact"} onClick={() => setOpenSection(openSection === "contact" ? null : "contact")}>
          <div className="space-y-3 text-sm"><ContactRow icon={<Mail />} label={t("panel.email")}><a className="break-all font-medium text-geo-blue hover:underline" href={`mailto:${candidate.email}`}>{candidate.email}</a></ContactRow><ContactRow icon={<Phone />} label={t("panel.phone")}><a className="font-medium text-geo-blue hover:underline" href={`tel:${candidate.phone.replace(/[^+\d]/g, "")}`}>{candidate.phone}</a></ContactRow><ContactRow icon={<MapPin />} label={t("panel.location")}><span className="font-medium text-geo-ink">{candidate.location}</span></ContactRow><ContactRow icon={<ExternalLink />} label={st("eval.externalProfile")}>{candidate.profileUrl ? <a href={candidate.profileUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-geo-blue hover:underline">{st("eval.openDemoProfile")}<ExternalLink className="h-3 w-3" /></a> : <span className="text-geo-muted">{st("eval.profileUnavailable")}</span>}</ContactRow></div>
        </EvalDisclosure>

        <EvalDisclosure title={st("eval.answers")} open={openSection === "answers"} onClick={() => setOpenSection(openSection === "answers" ? null : "answers")}>
          <AnswerGroup title={st("eval.cognitiveTest")} detail={candidate.answerBreakdown.cognitive} description={st("eval.cognitiveDetail")} /><AnswerGroup title={st("eval.knowledgeTest")} detail={candidate.answerBreakdown.knowledge} description={st("eval.knowledgeDetail")} />
          <p className="mt-3 text-xs leading-5 text-geo-muted">{st("eval.answerHint")}</p>
        </EvalDisclosure>

        <EvalDisclosure title={st("eval.integrity")} open={openSection === "integrity"} onClick={() => setOpenSection(openSection === "integrity" ? null : "integrity")}>
          <div className="flex gap-2 text-sm leading-5 text-geo-muted"><FileWarning className="mt-0.5 h-4 w-4 shrink-0 text-geo-orange" />{candidate.integrity}</div><div className="mt-3 grid grid-cols-3 gap-2 text-center"><IntegrityStat label={st("eval.tabs")} value={candidate.tabSwitches} /><IntegrityStat label={st("eval.fullscreen")} value={candidate.fullscreenExits} /><IntegrityStat label={st("eval.events")} value={candidate.loggedEvents} /></div>
        </EvalDisclosure>

        <EvalDisclosure title={`${st("eval.feedback")} · ${st("eval.demoOnly")}`} open={openSection === "feedback"} onClick={() => setOpenSection(openSection === "feedback" ? null : "feedback")}>
          <p className="mb-3 text-xs leading-5 text-geo-muted">{st("eval.feedbackHint")}</p>
          {candidate.feedback.length ? <div className="mb-4 space-y-2" data-testid="feedback-history">{candidate.feedback.map((entry) => <article key={entry.id} className="rounded-lg bg-geo-canvas p-3"><div className="flex flex-wrap items-center justify-between gap-2"><span className="rounded-full border border-geo-line bg-card px-2 py-0.5 text-[11px] font-semibold text-geo-blue">{entry.type === "Interview" ? st("eval.interviewFeedback") : st("eval.reviewFeedback")}</span><span className="text-[11px] text-geo-muted">{entry.timestamp}</span></div><p className="mt-2 text-sm leading-5 text-geo-ink">{entry.text}</p><p className="mt-2 text-[11px] text-geo-muted">{entry.author}</p></article>)}</div> : <p className="mb-4 rounded-lg bg-geo-canvas p-3 text-xs leading-5 text-geo-muted">{st("eval.feedbackEmpty")}</p>}
          <label className="text-xs font-semibold text-geo-ink">{st("eval.feedbackType")}<select value={feedbackType} onChange={(event) => setFeedbackType(event.target.value as LeverFeedbackEntry["type"])} className="mt-1.5 w-full rounded-lg border border-geo-line bg-card px-2.5 py-2 text-sm font-normal"><option value="Review">{st("eval.reviewFeedback")}</option><option value="Interview">{st("eval.interviewFeedback")}</option></select></label>
          <textarea aria-label={st("eval.feedbackDraft")} value={feedback} onChange={(event) => setFeedback(event.target.value)} placeholder={st("eval.feedbackPlaceholder")} className="mt-2 min-h-20 w-full resize-none rounded-lg border border-geo-line p-2.5 text-sm leading-5 outline-none focus:border-geo-blue" />
          <button onClick={saveFeedback} disabled={!feedback.trim()} className="mt-2 rounded-lg border border-geo-blue px-3 py-2 text-sm font-semibold text-geo-blue disabled:opacity-40">{st("eval.submitFeedback")}</button>
          <p className="mt-2 text-[11px] leading-4 text-geo-muted">{st("eval.simulated")}</p>
        </EvalDisclosure>

        <section className="mt-4 border-t border-geo-line pt-4">
          <div className="flex items-center justify-between gap-2"><h3 className="text-xs font-semibold text-geo-ink">{t("panel.notes")}</h3>{note && <span className="text-[11px] text-geo-muted">{st("eval.draftSaved")}</span>}</div>
          <p className="mt-1 text-[11px] text-geo-muted">{t("panel.notesHint")}</p>
          <textarea value={note} onChange={(event) => { setNote(event.target.value); patch({ notes: event.target.value }); }} placeholder={t("panel.notesPlaceholder")} className="mt-2 min-h-20 w-full resize-none rounded-lg border border-geo-line bg-geo-canvas p-3 text-sm leading-5 outline-none placeholder:text-geo-muted focus:border-geo-blue" />
          <button onClick={saveNote} disabled={!note.trim()} className="mt-2 flex items-center gap-1.5 rounded-lg bg-geo-blue px-3 py-2 text-sm font-semibold text-geo-on-dark disabled:opacity-40"><MessageSquarePlus className="h-3.5 w-3.5" />{t("panel.saveNote")}</button>
          {candidate.noteHistory.length > 0 && <div className="mt-4 space-y-2"><h4 className="text-xs font-semibold uppercase tracking-wider text-geo-muted">{st("eval.savedNotes")}</h4>{candidate.noteHistory.map((entry) => <div key={entry.id} className="rounded-lg bg-geo-canvas p-3"><p className="text-sm leading-5 text-geo-ink">{entry.text}</p><p className="mt-2 text-[11px] text-geo-muted">{entry.author} · {entry.timestamp}</p></div>)}</div>}
        </section>

        <section className="mt-5 border-t border-geo-line pt-4">
          <h3 className="flex items-center gap-1.5 text-xs font-semibold text-geo-ink"><Tag className="h-3.5 w-3.5 text-geo-blue" />{t("panel.tags")}</h3>
          <div className="mt-2 flex flex-wrap gap-1.5">{availableTags.map((tagName) => <button key={tagName} aria-pressed={candidate.tags.includes(tagName)} onClick={() => toggleTag(tagName)} className={`rounded-full border px-2 py-1 text-xs ${candidate.tags.includes(tagName) ? "border-geo-blue bg-geo-blue/10 text-geo-blue" : "border-geo-line text-geo-muted"}`}>{tag(tagName)}</button>)}</div>
          <div className="mt-2 flex gap-1"><input value={customTag} onChange={(event) => setCustomTag(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") addTag(); }} placeholder={st("eval.customTag")} className="min-w-0 flex-1 rounded-lg border border-geo-line px-2.5 py-2 text-sm outline-none focus:border-geo-blue" /><button onClick={addTag} aria-label={st("eval.addTag")} className="rounded-lg border border-geo-line px-2 text-geo-blue"><Plus className="h-3.5 w-3.5" /></button></div>
        </section>

        <details className="mt-5 rounded-xl border border-geo-line">
          <summary className="cursor-pointer px-3 py-3 text-xs font-semibold text-geo-muted">{st("eval.admin")}</summary>
          <div className="border-t border-geo-line p-3"><p className="text-xs leading-5 text-geo-muted">{st("eval.adminHint")}</p>
            <button onClick={() => changeStage("Applied")} className="mt-3 flex w-full items-center gap-2 rounded-lg border border-geo-line px-3 py-2 text-xs font-semibold text-geo-ink"><RotateCcw className="h-3.5 w-3.5" />{st("eval.resetStage")}</button>
            {!adminConfirm ? <div className="mt-2 grid gap-2"><button onClick={() => setAdminConfirm("delete")} className="flex items-center gap-2 rounded-lg border border-destructive/30 px-3 py-2 text-xs font-semibold text-destructive"><Trash2 className="h-3.5 w-3.5" />{st("eval.deleteCandidate")}</button><button onClick={() => setAdminConfirm("reset")} className="flex items-center gap-2 rounded-lg border border-geo-line px-3 py-2 text-xs font-semibold text-geo-muted"><RotateCcw className="h-3.5 w-3.5" />{st("eval.reset")}</button></div> : <div className="mt-3 rounded-lg border border-destructive/30 bg-destructive/5 p-3"><p className="text-xs font-semibold text-destructive">{adminConfirm === "delete" ? st("eval.deleteTitle") : st("eval.resetTitle")}</p><p className="mt-1 text-xs leading-5 text-geo-muted">{adminConfirm === "delete" ? st("eval.deleteText") : st("eval.resetText")}</p><div className="mt-3 flex gap-2"><button onClick={() => { if (adminConfirm === "delete") removeCandidate(); else { resetDemo(); setAdminConfirm(null); toast.success(st("eval.resetDone")); } }} className="rounded-md bg-destructive px-2.5 py-1.5 text-xs font-semibold text-destructive-foreground">{st("eval.confirm")}</button><button onClick={() => setAdminConfirm(null)} className="rounded-md border border-geo-line bg-card px-2.5 py-1.5 text-xs">{st("eval.cancel")}</button></div></div>}
          </div>
        </details>
      </div>
    </div>
  );
}

function EvalDisclosure({ title, open, onClick, children }: { title: string; open: boolean; onClick: () => void; children: React.ReactNode }) {
  return <section className="mt-3 rounded-xl border border-geo-line"><button aria-expanded={open} onClick={onClick} className="flex w-full items-center justify-between gap-2 px-3 py-3 text-left text-xs font-semibold text-geo-ink"><span>{title}</span><ChevronDown className={`h-3.5 w-3.5 shrink-0 transition ${open ? "rotate-180" : ""}`} /></button>{open && <div className="border-t border-geo-line p-3">{children}</div>}</section>;
}
function ScoreLine({ label, value }: { label: string; value: number }) { return <div className="mb-2 flex items-center justify-between text-sm"><span className="text-geo-muted">{label}</span><span className="font-semibold text-geo-ink">{value}%</span></div>; }
function Detail({ label, value }: { label: string; value: string }) { return <div><dt className="text-xs text-geo-muted">{label}</dt><dd className="mt-0.5 font-medium leading-5 text-geo-ink">{value}</dd></div>; }
function IntegrityStat({ label, value }: { label: string; value: number }) { return <div className="rounded-md bg-geo-canvas p-2"><CalendarDays className="mx-auto h-3 w-3 text-geo-blue" /><p className="mt-1 text-sm font-semibold text-geo-ink">{value}</p><p className="text-[11px] leading-3 text-geo-muted">{label}</p></div>; }
function ContactRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) { return <div className="flex gap-2"><span className="mt-0.5 text-geo-blue [&>svg]:h-4 [&>svg]:w-4">{icon}</span><div><p className="text-xs text-geo-muted">{label}</p><div className="mt-0.5">{children}</div></div></div>; }
function AnswerGroup({ title, detail, description }: { title: string; detail: SpotlightCandidate["answerBreakdown"]["cognitive"]; description: string }) {
  const { st } = useSpotlightI18n();
  return <article className="mb-2 rounded-lg bg-geo-canvas p-3 last:mb-0"><div className="flex items-center justify-between gap-2"><h4 className="text-sm font-semibold text-geo-ink">{title}</h4><span className="text-xs font-medium text-geo-blue">{st("eval.answered", { answered: detail.answered, total: detail.total })}</span></div><p className="mt-1 text-xs text-geo-muted">{st("eval.timeMinutes", { count: detail.timeMinutes })}</p><p className="mt-2 text-xs leading-5 text-geo-muted">{description}</p></article>;
}
