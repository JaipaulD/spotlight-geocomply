import { ArrowRight, Check, ChevronDown, ChevronLeft, ChevronRight, FileText, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { STAGES, STATUSES, TAGS, videoFor, type Candidate, type Stage } from "@/lib/candidates";
import { useI18n } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { ChoiceLabel, SignalDiscovery, SuggestedLabel } from "./SignalDiscovery";
import { Stars } from "./Stars";

const Row = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="flex justify-between gap-5 border-b py-3 text-sm last:border-0"><span className="shrink-0 text-muted-foreground">{label}</span><span className="text-right font-semibold">{value}</span></div>
);

function DetailCard({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return <section className="rounded-2xl border bg-card p-5 shadow-sm"><div className="mb-2 flex flex-wrap items-baseline gap-2"><h3 className="text-xs font-extrabold uppercase tracking-wider">{title}</h3>{subtitle && <span className="text-[11px] text-muted-foreground">{subtitle}</span>}</div>{children}</section>;
}

export function CandidatePanel({ c, onClose, onPrev, onNext }: { c: Candidate; onClose: () => void; onPrev: (() => void) | undefined; onNext: (() => void) | undefined }) {
  const { update } = useStore();
  const { t, status, stage, tag, question, date } = useI18n();
  const [note, setNote] = useState(c.notes);
  const highlighted = [c.choiceQ, ...(c.suggestedQ === null ? [] : [c.suggestedQ])];
  const [openQs, setOpenQs] = useState<Set<number>>(new Set(highlighted));
  const [flash, setFlash] = useState<number | null>(null);
  const [tab, setTab] = useState<"review" | "details">("review");
  const vids = useRef<Record<number, HTMLVideoElement | null>>({});
  const qRefs = useRef<Record<number, HTMLDivElement | null>>({});
  useEffect(() => { setNote(c.notes); }, [c.id, c.notes]);
  useEffect(() => { setTab("review"); setOpenQs(new Set([c.choiceQ, ...(c.suggestedQ === null ? [] : [c.suggestedQ])])); }, [c.id, c.choiceQ, c.suggestedQ]);

  const play = (number: number) => {
    setOpenQs((current) => new Set(current).add(number));
    setFlash(number);
    setTimeout(() => {
      Object.values(vids.current).forEach((video) => { if (video && video !== vids.current[number]) video.pause(); });
      qRefs.current[number]?.scrollIntoView({ behavior: "smooth", block: "center" });
      vids.current[number]?.play().catch(() => {});
    }, 50);
    setTimeout(() => setFlash(null), 2200);
  };
  const toggleQ = (number: number) => setOpenQs((current) => { const next = new Set(current); if (next.has(number)) next.delete(number); else next.add(number); return next; });
  const move = (nextStage: Stage) => { update(c.id, { stage: nextStage }); toast.success(t("panel.moved", { stage: stage(nextStage) })); };
  const stageIndex = STAGES.indexOf(c.stage);
  const tabClass = "relative px-1 pb-3 text-sm font-bold text-muted-foreground transition hover:text-foreground";

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-foreground/35 backdrop-blur-[2px]" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={c.name} className="flex h-full w-full max-w-6xl flex-col bg-background shadow-2xl" onClick={(event) => event.stopPropagation()}>
        <div className="border-b bg-card px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="min-w-0"><p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{c.stream}</p><h2 className="mt-0.5 truncate text-xl font-extrabold tracking-tight sm:text-2xl">{c.name}</h2></div>
            <select aria-label={t("dashboard.status")} value={c.status} onChange={(event) => update(c.id, { status: event.target.value as Candidate["status"] })} className="ml-2 hidden rounded-full border bg-success-soft px-3 py-1.5 text-xs font-bold text-success sm:block">{STATUSES.map((value) => <option key={value} value={value}>{status(value)}</option>)}</select>
            <div className="ml-auto flex shrink-0 items-center gap-1">
              <button disabled={!onPrev} onClick={onPrev} aria-label={t("panel.previous")} className="rounded-lg p-2 transition hover:bg-muted disabled:opacity-25"><ChevronLeft className="h-5 w-5" /></button>
              <button disabled={!onNext} onClick={onNext} aria-label={t("panel.next")} className="rounded-lg p-2 transition hover:bg-muted disabled:opacity-25"><ChevronRight className="h-5 w-5" /></button>
              <span className="mx-1 h-5 w-px bg-border" />
              <button onClick={onClose} aria-label={t("panel.close")} className="rounded-lg p-2 transition hover:bg-muted"><X className="h-5 w-5" /></button>
            </div>
          </div>
          <div className="mt-4 flex gap-6 border-b">
            <button onClick={() => setTab("review")} className={`${tabClass} ${tab === "review" ? "text-brand after:absolute after:inset-x-0 after:bottom-[-1px] after:h-0.5 after:bg-brand" : ""}`}>{t("panel.reviewTab")}</button>
            <button onClick={() => setTab("details")} className={`${tabClass} ${tab === "details" ? "text-brand after:absolute after:inset-x-0 after:bottom-[-1px] after:h-0.5 after:bg-brand" : ""}`}>{t("panel.detailsTab")}</button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
          {tab === "review" ? (
            <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
              <div className="min-w-0 space-y-5">
                <SignalDiscovery c={c} onPlay={play} />
                <section className="rounded-2xl border bg-card p-5 shadow-sm">
                  <h3 className="font-extrabold tracking-tight">{t("video.title")}</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">{t("video.subtitle")}</p>
                  <div className="mt-4 space-y-2.5">
                    {Array.from({ length: 5 }, (_, index) => {
                      const number = index + 1;
                      const expanded = openQs.has(number);
                      return (
                        <div key={number} ref={(element) => { qRefs.current[number] = element; }} className={`rounded-xl border transition ${flash === number ? "border-brand bg-brand-soft ring-2 ring-brand/15" : "bg-background"}`}>
                          <button onClick={() => toggleQ(number)} className="flex w-full items-center gap-3 p-3 text-left">
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-muted text-[11px] font-extrabold">Q{number}</span>
                            <span className="min-w-0 flex-1"><span className="block text-sm font-bold">{t("video.question", { number })}</span><span className="mt-0.5 block truncate text-xs text-muted-foreground">{question(number)}</span></span>
                            <span className="hidden flex-wrap justify-end gap-1 xl:flex">{c.choiceQ === number && <ChoiceLabel />}{c.suggestedQ === number && <SuggestedLabel short />}</span>
                            <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition ${expanded ? "rotate-180" : ""}`} />
                          </button>
                          {expanded && <div className="px-3 pb-3"><p className="border-t px-1 pb-3 pt-3 text-sm leading-6 text-muted-foreground">{question(number)}</p><div className="relative overflow-hidden rounded-xl bg-foreground"><video ref={(element) => { vids.current[number] = element; }} src={videoFor(index)} controls preload="metadata" className="aspect-video w-full" /><span className="pointer-events-none absolute left-3 top-3 rounded-md bg-foreground/75 px-2 py-1 text-[10px] font-semibold text-background">{t("video.sample")}</span></div></div>}
                        </div>
                      );
                    })}
                  </div>
                </section>
                <section className="rounded-2xl border bg-card p-5 shadow-sm">
                  <h3 className="font-extrabold tracking-tight">{t("panel.notes")}</h3><p className="mt-1 text-xs text-muted-foreground">{t("panel.notesHint")}</p>
                  <textarea aria-label={t("panel.notes")} value={note} onChange={(event) => setNote(event.target.value)} rows={3} placeholder={t("panel.notesPlaceholder")} className="mt-3 w-full resize-none rounded-xl border bg-background p-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/15" />
                  <button onClick={() => { update(c.id, { notes: note }); toast.success(t("panel.noteSaved")); }} className="mt-2 rounded-lg border px-4 py-2 text-xs font-bold transition hover:bg-muted">{t("panel.saveNote")}</button>
                </section>
              </div>

              <aside className="space-y-4 lg:sticky lg:top-24">
                <section className="rounded-2xl border bg-card p-5 shadow-sm">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{t("panel.overallPerformance")}</p>
                  <div className="mt-2 flex items-end justify-between"><p className="text-4xl font-extrabold tracking-tight text-brand">{c.overall}%</p><span className="mb-1 inline-flex items-center gap-1 rounded-full bg-success-soft px-2 py-1 text-[10px] font-bold text-success"><Check className="h-3 w-3" />{t("panel.videoSubmitted")}</span></div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-brand" style={{ width: `${c.overall}%` }} /></div>
                  <div className="mt-3"><Row label={t("dashboard.cognitive")} value={`${c.cognitive}%`} /><Row label={t("dashboard.knowledge")} value={`${c.knowledge}%`} /></div>
                </section>
                <section className="rounded-2xl border bg-card p-5 shadow-sm">
                  <div className="flex items-center justify-between gap-2"><p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{t("panel.leverStage")}</p><p className="text-[11px] text-muted-foreground">{t("panel.stageProgress", { current: stageIndex + 1, total: STAGES.length })}</p></div>
                  <p className="mt-2 font-extrabold">{stage(c.stage)}</p><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-brand" style={{ width: `${((stageIndex + 1) / STAGES.length) * 100}%` }} /></div>
                </section>
                <section className="rounded-2xl border bg-card p-5 shadow-sm">
                  <div className="flex items-center justify-between"><h3 className="text-xs font-extrabold uppercase tracking-wider">{t("panel.tags")}</h3><Stars value={c.rating} onChange={(rating) => update(c.id, { rating })} /></div>
                  <div className="mt-3 flex flex-wrap gap-2">{TAGS.map((item) => { const active = c.tags.includes(item.name); return <button key={item.name} onClick={() => update(c.id, { tags: active ? c.tags.filter((value) => value !== item.name) : [...c.tags, item.name] })} className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${active ? "border-brand/25 bg-brand-soft text-brand" : "hover:bg-muted"}`}>{tag(item.name)}</button>; })}</div>
                  <p className="mt-3 text-[10px] text-muted-foreground">{t("panel.tagsHint")}</p>
                </section>
                <section className="rounded-2xl border bg-card p-3 shadow-sm">
                  <p className="px-2 pb-2 pt-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{t("panel.leverStage")}</p>
                  {(["Longlist", "HM Review", "1st Interview"] as Stage[]).map((nextStage) => <button key={nextStage} onClick={() => move(nextStage)} className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-xs font-bold text-brand transition hover:bg-brand-soft">{t("panel.moveTo", { stage: stage(nextStage) })}<ArrowRight className="h-3.5 w-3.5" /></button>)}
                  <button onClick={() => { update(c.id, { status: "Rejected" }); toast(t("panel.rejected")); }} className="mt-2 w-full rounded-lg border border-destructive/20 px-3 py-2.5 text-xs font-bold text-destructive transition hover:bg-destructive/5">{t("panel.reject")}</button>
                </section>
              </aside>
            </div>
          ) : (
            <div className="mx-auto grid max-w-4xl items-start gap-5 md:grid-cols-2">
              <DetailCard title={t("panel.assessmentDetails")}><Row label={t("panel.dateCompleted")} value={date(c.date)} /><Row label={t("panel.stream")} value={c.stream} /><Row label={t("panel.appliedTo")} value={`${c.posting} · ${c.location}`} /><Row label={t("panel.leverStage")} value={stage(c.stage)} /></DetailCard>
              <DetailCard title={t("panel.contact")} subtitle={t("panel.fromLever")}><Row label={t("panel.email")} value={c.email} /><Row label={t("panel.phone")} value={c.phone} /><Row label={t("panel.location")} value={c.location} /></DetailCard>
              <DetailCard title={t("panel.resume")} subtitle={t("panel.fromLever")}><div className="rounded-xl border bg-muted/40 p-4 text-xs leading-5"><div className="flex items-center gap-2 font-bold"><FileText className="h-4 w-4" />{c.name.replace(" ", "_")}_Resume.pdf<span className="ml-auto font-normal text-muted-foreground">{t("panel.sample")}</span></div><p className="mt-4 font-extrabold">{c.name}</p><p className="text-muted-foreground">BSc Computer Science, University of British Columbia (2027)</p><p className="mt-2 text-muted-foreground">• Marketing ops intern — built email automation flows<br />• Led student hackathon team of 6<br />• Python, SQL, HubSpot, Figma</p></div></DetailCard>
              <div className="space-y-5"><DetailCard title={t("panel.integrity")}><p className="text-sm leading-6 text-muted-foreground">{c.integrity}</p></DetailCard><DetailCard title={t("panel.feedback")} subtitle={t("panel.fromLever")}><Row label={t("panel.eligible")} value={t("common.yes")} /><Row label={t("panel.available")} value={t("common.yes")} /><Row label={t("panel.hear")} value={t("panel.campus")} /></DetailCard></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
