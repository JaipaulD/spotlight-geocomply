import { useEffect, useState } from "react";
import { ExternalLink, FileText, Maximize2, Minus, Plus, X } from "lucide-react";
import type { SpotlightCandidate } from "@/lib/spotlight";
import { useSpotlightI18n } from "@/lib/spotlight-i18n";

export function DocumentViewer({ candidate }: { candidate: SpotlightCandidate }) {
  const { st } = useSpotlightI18n();
  const [tab, setTab] = useState<"resume" | "cover">("resume");
  const [zoom, setZoom] = useState(100);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => { setTab("resume"); setZoom(100); setExpanded(false); }, [candidate.id]);

  const openDocument = () => {
    const rootStyles = getComputedStyle(document.documentElement);
    const ink = rootStyles.getPropertyValue("--geo-ink").trim();
    const muted = rootStyles.getPropertyValue("--geo-muted").trim();
    const html = `<!doctype html><title>${candidate.name} — ${st("docs.fictional")}</title><style>body{font:16px system-ui;max-width:760px;margin:60px auto;line-height:1.6;color:${ink}}h1{font-size:32px}small{color:${muted}}</style><small>${st("docs.fictional")}</small><h1>${candidate.name}</h1><h2>${tab === "resume" ? st("docs.resume") : st("docs.cover")}</h2><p>${tab === "resume" ? st("docs.summary") : st("docs.coverBody")}</p>`;
    const url = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    window.open(url, "_blank", "noopener,noreferrer");
    window.setTimeout(() => URL.revokeObjectURL(url), 10000);
  };

  return (
    <div className={`${expanded ? "fixed inset-3 z-[90] rounded-xl shadow-2xl" : "relative h-full"} flex min-h-0 flex-col bg-geo-canvas`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-geo-line bg-card px-3 py-2.5">
        <div className="flex rounded-lg bg-geo-canvas p-0.5">
          <button onClick={() => setTab("resume")} className={`rounded-md px-2.5 py-1.5 text-xs font-semibold ${tab === "resume" ? "bg-card text-geo-blue shadow-sm" : "text-geo-muted"}`}>{st("docs.resume")}</button>
          <button onClick={() => setTab("cover")} disabled={!candidate.hasCoverLetter} className={`rounded-md px-2.5 py-1.5 text-xs font-semibold disabled:opacity-40 ${tab === "cover" ? "bg-card text-geo-blue shadow-sm" : "text-geo-muted"}`}>{st("docs.cover")}</button>
        </div>
        <div className="flex items-center gap-1 text-geo-muted">
          <button onClick={() => setZoom((value) => Math.max(70, value - 10))} aria-label={st("docs.zoomOut")} className="rounded p-1.5 hover:bg-geo-canvas"><Minus className="h-3.5 w-3.5" /></button>
          <span className="w-9 text-center text-xs tabular-nums">{zoom}%</span>
          <button onClick={() => setZoom((value) => Math.min(160, value + 10))} aria-label={st("docs.zoomIn")} className="rounded p-1.5 hover:bg-geo-canvas"><Plus className="h-3.5 w-3.5" /></button>
          <button onClick={() => setZoom(100)} className="ml-1 rounded px-2 py-1.5 text-xs font-medium hover:bg-geo-canvas">{st("docs.fit")}</button>
          <button onClick={openDocument} aria-label={st("docs.open")} className="rounded p-1.5 hover:bg-geo-canvas"><ExternalLink className="h-3.5 w-3.5" /></button>
          <button onClick={() => setExpanded((value) => !value)} aria-label={expanded ? st("docs.close") : st("docs.expand")} className="rounded p-1.5 hover:bg-geo-canvas">{expanded ? <X className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}</button>
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-auto p-4">
        {!candidate.hasCoverLetter && tab === "cover" ? <p className="p-8 text-center text-sm text-geo-muted">{st("docs.empty")}</p> : (
          <article className="mx-auto min-h-[760px] bg-card p-8 text-geo-ink shadow-sm ring-1 ring-geo-line" style={{ width: `${zoom}%`, minWidth: `${Math.max(280, zoom * 3.2)}px` }}>
            <div className="flex items-start justify-between border-b-2 border-geo-blue pb-5">
              <div><p className="text-[11px] font-bold uppercase tracking-[0.18em] text-geo-orange">{st("docs.fictional")}</p><h2 className="mt-2 font-display text-2xl font-semibold">{candidate.name}</h2><p className="mt-1 text-sm text-geo-muted">{candidate.stream}</p></div>
              <FileText className="h-7 w-7 text-geo-blue" />
            </div>
            <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-geo-muted"><span>{candidate.email}</span><span>{candidate.phone}</span><span>{candidate.location}</span></div>
            {tab === "resume" ? <>
              <p className="mt-6 text-xs leading-5 text-geo-muted">{st("docs.summary")}</p>
              <DocumentSection title={st("docs.experience")}><DocumentItem title="Marketing Automation Assistant" meta="Northstar Student Labs · 2025–2026" text="Built segmented email journeys, documented campaign experiments, and presented weekly findings to a small cross-functional team." /><DocumentItem title="Community Events Coordinator" meta="Student Innovation Society · 2024–2025" text="Coordinated event communications and improved sign-up follow-up with simple automated workflows." /></DocumentSection>
              <DocumentSection title={st("docs.education")}><DocumentItem title="BBA, Marketing & Business Technology" meta="2023–2027" text="Coursework in analytics, customer discovery, digital marketing, and information systems." /></DocumentSection>
              <DocumentSection title={st("docs.skills")}><p className="text-xs leading-6">HubSpot · Customer research · A/B testing · SQL fundamentals · Lifecycle marketing · Figma</p></DocumentSection>
            </> : <div className="mt-8 space-y-5 text-xs leading-6"><p>{st("docs.coverGreeting")}</p><p>{st("docs.coverBody")}</p><p>During a recent student project, I replaced a manual follow-up process with a small automated journey. We tested one segment at a time, spoke with recipients, and used their feedback to improve the next iteration.</p><p>Thank you for your consideration.<br />{candidate.name}</p></div>}
            <div className="mt-10 border-t border-geo-line pt-3 text-[11px] text-geo-muted">{st("docs.page")}</div>
          </article>
        )}
      </div>
    </div>
  );
}

function DocumentSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="mt-6"><h3 className="border-b border-geo-line pb-1.5 text-xs font-bold uppercase tracking-[0.14em] text-geo-blue">{title}</h3><div className="mt-3 space-y-4">{children}</div></section>;
}
function DocumentItem({ title, meta, text }: { title: string; meta: string; text: string }) {
  return <div><div className="flex flex-wrap justify-between gap-2"><h4 className="text-xs font-semibold">{title}</h4><span className="text-[11px] text-geo-muted">{meta}</span></div><p className="mt-1 text-sm leading-5 text-geo-muted">{text}</p></div>;
}
