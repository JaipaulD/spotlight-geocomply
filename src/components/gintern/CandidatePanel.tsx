import { ChevronDown, ChevronLeft, ChevronRight, FileText, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { QUESTIONS, STAGES, STATUSES, TAGS, videoFor, type Candidate, type Stage } from "@/lib/candidates";
import { useStore } from "@/lib/store";
import { ChoiceLabel, SignalDiscovery, SuggestedLabel } from "./SignalDiscovery";
import { Stars } from "./Stars";

function Section({ title, sub, children, open: init = true }: { title: string; sub?: string; children: React.ReactNode; open?: boolean }) {
  const [open, setOpen] = useState(init);
  return (
    <div className="border-t pt-4">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center text-xs font-bold tracking-wider text-muted-foreground">
        {title}{sub && <span className="ml-1 font-normal normal-case">({sub})</span>}
        <ChevronDown className={`ml-auto h-4 w-4 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}
const Row = ({ k, v }: { k: string; v: React.ReactNode }) => (
  <div className="flex justify-between gap-4 border-b py-2.5 text-sm"><span className="text-muted-foreground">{k}</span><span className="text-right font-semibold">{v}</span></div>
);

export function CandidatePanel({ c, onClose, onPrev, onNext }: { c: Candidate; onClose: () => void; onPrev: (() => void) | undefined; onNext: (() => void) | undefined }) {
  const { update } = useStore();
  const [note, setNote] = useState(c.notes);
  const [openQs, setOpenQs] = useState<Set<number>>(new Set(QUESTIONS.map((_, i) => i + 1)));
  const [flash, setFlash] = useState<number | null>(null);
  const vids = useRef<Record<number, HTMLVideoElement | null>>({});
  const qRefs = useRef<Record<number, HTMLDivElement | null>>({});
  useEffect(() => { setNote(c.notes); }, [c.id, c.notes]);

  const play = (q: number) => {
    setOpenQs((s) => new Set(s).add(q));
    setFlash(q);
    setTimeout(() => {
      Object.values(vids.current).forEach((v) => v && v !== vids.current[q] && v.pause());
      qRefs.current[q]?.scrollIntoView({ behavior: "smooth", block: "center" });
      vids.current[q]?.play().catch(() => {});
    }, 50);
    setTimeout(() => setFlash(null), 2200);
  };
  const toggleQ = (q: number) => setOpenQs((s) => { const n = new Set(s); if (n.has(q)) n.delete(q); else n.add(q); return n; });
  const move = (stage: Stage) => { update(c.id, { stage }); toast.success(`Moved to ${stage}`); };
  const stageIdx = STAGES.indexOf(c.stage);

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-foreground/30" onClick={onClose}>
      <div className="flex h-full w-full max-w-6xl flex-col bg-card shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b px-6 py-4">
          <h2 className="text-xl font-bold">{c.name}</h2>
          <select value={c.status} onChange={(e) => update(c.id, { status: e.target.value as Candidate["status"] })} className="rounded-full border bg-success-soft px-2 py-0.5 text-xs font-semibold text-success">
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <div className="ml-auto flex items-center gap-1">
            <button disabled={!onPrev} onClick={onPrev} aria-label="Previous candidate" className="rounded p-1.5 disabled:opacity-30"><ChevronLeft className="h-5 w-5" /></button>
            <button disabled={!onNext} onClick={onNext} aria-label="Next candidate" className="rounded p-1.5 disabled:opacity-30"><ChevronRight className="h-5 w-5" /></button>
            <button onClick={onClose} aria-label="Close" className="rounded p-1.5"><X className="h-5 w-5" /></button>
          </div>
        </div>
        <div className="grid flex-1 grid-cols-[1.35fr_1fr] gap-6 overflow-y-auto px-6 py-5">
          <div className="space-y-5">
            <ol className="flex items-center">
              {STAGES.map((s, i) => (
                <li key={s} className="flex flex-1 flex-col items-center text-center text-[11px]">
                  <span className={`mb-1 h-3 w-3 rounded-full ${i <= stageIdx ? "bg-brand" : "bg-muted"}`} />
                  <span className={i === stageIdx ? "font-bold text-brand" : "text-muted-foreground"}>{s}</span>
                </li>
              ))}
            </ol>
            <SignalDiscovery c={c} onPlay={play} />
            <Section title="VIDEO RESPONSE">
              <div className="space-y-4">
                {QUESTIONS.map((q, i) => {
                  const n = i + 1;
                  return (
                    <div key={n} ref={(el) => { qRefs.current[n] = el; }} className={`rounded-md p-2 transition ${flash === n ? "bg-brand-soft ring-2 ring-brand" : ""}`}>
                      <button onClick={() => toggleQ(n)} className="flex w-full flex-wrap items-center gap-2 text-left text-sm font-bold">
                        Question {n}
                        {c.choiceQ === n && <ChoiceLabel />}
                        {c.suggestedQ === n && <SuggestedLabel short />}
                        <ChevronDown className={`ml-auto h-4 w-4 transition ${openQs.has(n) ? "rotate-180" : ""}`} />
                      </button>
                      <p className="mt-1 text-sm text-muted-foreground">{q}</p>
                      {openQs.has(n) && (
                        <div className="relative mt-2">
                          <video ref={(el) => { vids.current[n] = el; }} src={videoFor(i)} controls preload="metadata" className="aspect-video w-full rounded-md bg-foreground" />
                          <span className="absolute left-2 top-2 rounded bg-foreground/70 px-1.5 text-[10px] text-background">Sample footage</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </Section>
            <Section title="INTERNAL NOTES">
              <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} placeholder="Add a note for the hiring team…" className="w-full rounded-md border p-2 text-sm" />
              <button onClick={() => { update(c.id, { notes: note }); toast.success("Note saved"); }} className="mt-2 rounded-md bg-brand px-4 py-1.5 text-sm font-semibold text-primary-foreground">Save Note</button>
            </Section>
            <Section title="TAGS" sub="synced with Lever · simulated">
              <div className="flex flex-wrap gap-2">
                {TAGS.map((t) => {
                  const on = c.tags.includes(t.name);
                  return (
                    <button key={t.name} onClick={() => update(c.id, { tags: on ? c.tags.filter((x) => x !== t.name) : [...c.tags, t.name] })} className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${on ? "border-brand bg-brand-soft text-brand" : ""}`}>
                      <span className={`h-2 w-2 rounded-full ${t.dot}`} />{t.name}
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 flex items-center gap-2 text-sm"><span className="text-muted-foreground">Rating</span><Stars value={c.rating} onChange={(rating) => update(c.id, { rating })} /></div>
            </Section>
            <div className="flex flex-wrap gap-2 border-t pt-4">
              {(["Longlist", "HM Review", "1st Interview"] as Stage[]).map((s) => (
                <button key={s} onClick={() => move(s)} className="rounded-md border border-brand px-3 py-1.5 text-sm font-semibold text-brand">Move to {s}</button>
              ))}
              <button onClick={() => { update(c.id, { status: "Rejected" }); toast("Candidate rejected"); }} className="rounded-md border border-destructive px-3 py-1.5 text-sm font-semibold text-destructive">Reject Candidate</button>
            </div>
          </div>
          <div className="space-y-5">
            <div className="rounded-lg border p-4">
              <p className="text-xs font-bold tracking-wider text-muted-foreground">OVERALL PERFORMANCE</p>
              <p className="mt-1 text-4xl font-extrabold text-brand">{c.overall}%</p>
              <div className="mt-2 h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-success" style={{ width: `${c.overall}%` }} /></div>
              <div className="mt-3">
                <Row k="Stage 1: Cognitive Test" v={`${c.cognitive}%`} />
                <Row k="Stage 2: Knowledge Test" v={`${c.knowledge}%`} />
                <Row k="Stage 3: Video Interview" v="Submitted ✓" />
              </div>
            </div>
            <Section title="ASSESSMENT DETAILS">
              <Row k="Date Completed" v={c.date} />
              <Row k="Assessment stream" v={c.stream} />
              <Row k="Applied to (Lever)" v={`${c.posting} · ${c.location}`} />
              <Row k="Lever stage" v={c.stage} />
            </Section>
            <Section title="CONTACT" sub="from Lever">
              <Row k="Email" v={c.email} /><Row k="Phone" v={c.phone} /><Row k="Location" v={c.location} />
            </Section>
            <Section title="RESUME" sub="from Lever">
              <div className="space-y-2 rounded-md border bg-muted/40 p-4 text-xs">
                <div className="flex items-center gap-2 font-semibold"><FileText className="h-4 w-4" />{c.name.replace(" ", "_")}_Resume.pdf <span className="ml-auto font-normal text-muted-foreground">Sample</span></div>
                <p className="font-bold">{c.name}</p>
                <p className="text-muted-foreground">BSc Computer Science, University of British Columbia (2027)</p>
                <p className="text-muted-foreground">• Marketing ops intern — built email automation flows<br />• Led student hackathon team of 6<br />• Python, SQL, HubSpot, Figma</p>
              </div>
            </Section>
            <Section title="ASSESSMENT INTEGRITY">
              <p className="text-sm">{c.integrity}</p>
            </Section>
            <Section title="LEVER FEEDBACK" open={false}>
              <Row k="Q: Eligible to work in Canada?" v="Yes" />
              <Row k="Q: Available May–Aug 2026?" v="Yes" />
              <Row k="Q: How did you hear about us?" v="Campus event" />
            </Section>
          </div>
        </div>
      </div>
    </div>
  );
}
