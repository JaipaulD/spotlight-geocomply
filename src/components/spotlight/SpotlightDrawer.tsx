import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, FileText, GripVertical, PanelLeft, SlidersHorizontal, X } from "lucide-react";
import { Group, Panel, Separator } from "react-resizable-panels";
import type { SpotlightCandidate } from "@/lib/spotlight";
import { useSpotlightI18n } from "@/lib/spotlight-i18n";
import { DocumentViewer } from "./DocumentViewer";
import { EvaluationColumn } from "./EvaluationColumn";
import { QuickCompare } from "./QuickCompare";
import { VideoEvidence } from "./VideoEvidence";

function useDesktop() {
  return useSyncExternalStore(
    (callback) => { const query = window.matchMedia("(min-width: 1024px)"); query.addEventListener("change", callback); return () => query.removeEventListener("change", callback); },
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => false,
  );
}

type CompareSelection = { id: string; question: number };

export function SpotlightDrawer({ candidate, queue, roster, onClose, onSelect }: {
  candidate: SpotlightCandidate;
  queue: SpotlightCandidate[];
  roster: SpotlightCandidate[];
  onClose: () => void;
  onSelect: (id: string) => void;
}) {
  const { st } = useSpotlightI18n();
  const [compare, setCompare] = useState<CompareSelection | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const desktop = useDesktop();
  const index = Math.max(0, queue.findIndex((item) => item.id === candidate.id));
  const compareCandidate = roster.find((item) => item.id === compare?.id) ?? null;

  useEffect(() => { setCompare(null); }, [candidate.id]);
  useEffect(() => { closeRef.current?.focus(); }, []);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight" && queue[index + 1]) onSelect(queue[index + 1]!.id);
      if (event.key === "ArrowLeft" && queue[index - 1]) onSelect(queue[index - 1]!.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onClose, onSelect, queue]);

  const openCompare = (id: string, question: number) => {
    const target = roster.find((item) => item.id === id);
    if (!target || target.posting !== candidate.posting || target.cohort !== candidate.cohort || target.questionVersion !== candidate.questionVersion) return;
    setCompare({ id, question });
  };
  const openFull = () => { if (compare) onSelect(compare.id); setCompare(null); };
  const video = <VideoEvidence candidate={candidate} onQuickCompare={openCompare} />;
  const documents = <DocumentViewer candidate={candidate} />;
  const handleDeleted = () => {
    const next = queue[index + 1] ?? queue[index - 1];
    if (next) onSelect(next.id);
    else onClose();
  };
  const evaluation = <EvaluationColumn candidate={candidate} onDeleted={handleDeleted} />;
  const comparison = compareCandidate && compare ? <QuickCompare original={candidate} candidate={compareCandidate} question={compare.question} onReturn={() => setCompare(null)} onOpenFull={openFull} /> : null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={`${st("drawer.evaluation")}: ${candidate.name}`}>
      <button className="absolute inset-0 h-full w-full cursor-default bg-geo-midnight/55" onClick={onClose} aria-label="Close candidate review" />
      <section className="absolute inset-y-0 right-0 flex w-full flex-col bg-card shadow-2xl lg:w-[92vw]">
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-geo-line bg-card px-4 py-3 lg:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-geo-blue font-display text-sm font-semibold text-geo-on-dark">{candidate.name.split(" ").map((part) => part[0]).join("")}</div>
            <div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h2 className="truncate font-display text-lg font-semibold text-geo-ink">{candidate.name}</h2><span className="rounded-full bg-geo-canvas px-2 py-0.5 text-[11px] font-semibold text-geo-muted">{st("dashboard.candidateId", { id: candidate.id })}</span></div><p className="mt-0.5 truncate text-xs text-geo-muted">{candidate.stream} · {st("drawer.queue", { position: index + 1, total: queue.length })}</p></div>
          </div>
          <div className="flex items-center gap-2">
            {compareCandidate && <button onClick={() => setCompare(null)} className="hidden items-center gap-1.5 rounded-lg border border-geo-orange/30 bg-geo-orange/10 px-3 py-2 text-xs font-semibold text-geo-orange sm:flex"><ChevronLeft className="h-3.5 w-3.5" />{st("drawer.back", { id: candidate.id })}</button>}
            <span className="hidden text-[11px] text-geo-muted xl:inline">{st("drawer.shortcuts")}</span>
            <div className="flex rounded-lg border border-geo-line p-0.5"><button onClick={() => queue[index - 1] && onSelect(queue[index - 1]!.id)} disabled={!queue[index - 1]} aria-label="Previous candidate" className="rounded-md p-2 text-geo-blue hover:bg-geo-canvas disabled:opacity-25"><ChevronLeft className="h-4 w-4" /></button><button onClick={() => queue[index + 1] && onSelect(queue[index + 1]!.id)} disabled={!queue[index + 1]} aria-label="Next candidate" className="rounded-md p-2 text-geo-blue hover:bg-geo-canvas disabled:opacity-25"><ChevronRight className="h-4 w-4" /></button></div>
            <button ref={closeRef} onClick={onClose} aria-label="Close candidate review" className="rounded-lg border border-geo-line p-2 text-geo-muted hover:bg-geo-canvas hover:text-geo-ink"><X className="h-4 w-4" /></button>
          </div>
        </header>
        <div className="min-h-0 flex-1">
          {desktop ? <Group orientation="horizontal" className="h-full" id="spotlight-review-columns">
            <Panel id="evidence" defaultSize="45%" minSize="25%" className="h-full min-h-0">
              <div className="relative h-full min-h-0 border-r border-geo-line">
                <div className={compareCandidate ? "hidden" : "h-full"}>{video}</div>
                {comparison}
              </div>
            </Panel>
            <Separator className="flex w-1.5 items-center justify-center bg-geo-line text-geo-muted outline-none transition hover:bg-geo-blue focus:bg-geo-blue" aria-label="Resize video and documents"><GripVertical className="h-4 w-4" /></Separator>
            <Panel id="documents" defaultSize="30%" minSize="20%" className="h-full min-h-0"><div className="h-full min-h-0 border-r border-geo-line">{documents}</div></Panel>
            <Separator className="flex w-1.5 items-center justify-center bg-geo-line text-geo-muted outline-none transition hover:bg-geo-blue focus:bg-geo-blue" aria-label="Resize documents and evaluation"><GripVertical className="h-4 w-4" /></Separator>
            <Panel id="evaluation" defaultSize="25%" minSize="20%" className="h-full min-h-0">{evaluation}</Panel>
          </Group> : <div className="h-full overflow-y-auto">
            <MobileHeading icon={<PanelLeft className="h-4 w-4" />} title={st("drawer.video")} />
            <div className={compareCandidate ? "hidden" : "relative min-h-[720px]"}>{video}</div>
            {compareCandidate && <div className="relative min-h-[720px]">{comparison}</div>}
            <MobileHeading icon={<FileText className="h-4 w-4" />} title={st("drawer.documents")} /><div className="h-[720px]">{documents}</div>
            <MobileHeading icon={<SlidersHorizontal className="h-4 w-4" />} title={st("drawer.evaluation")} />{evaluation}
          </div>}
        </div>
      </section>
    </div>
  );
}

function MobileHeading({ icon, title }: { icon: ReactNode; title: string }) {
  return <div className="flex items-center gap-2 border-y border-geo-line bg-geo-midnight px-4 py-3 text-xs font-semibold text-geo-on-dark">{icon}{title}</div>;
}
