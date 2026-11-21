import { createFileRoute } from "@tanstack/react-router";
import { Search, Sparkles, Zap } from "lucide-react";
import { useMemo, useState } from "react";
import { CandidatePanel } from "@/components/gintern/CandidatePanel";
import { Page, TagSidebar } from "@/components/gintern/Shell";
import { Stars } from "@/components/gintern/Stars";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { STATUSES, getHighlights } from "@/lib/candidates";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "G'intern Dashboard · Signal Discovery Prototype" },
      { name: "description", content: "Interactive prototype of Signal Discovery in the G'intern candidate assessment dashboard." },
      { property: "og:title", content: "G'intern Dashboard · Signal Discovery Prototype" },
      { property: "og:description", content: "Surface evidence sooner. Preserve reviewer judgment." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { candidates, update } = useStore();
  const [q, setQ] = useState("");
  const [rating, setRating] = useState("all");
  const [tag, setTag] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  const list = useMemo(() => candidates.filter((c) =>
    (c.name + c.posting + c.email).toLowerCase().includes(q.toLowerCase()) &&
    (rating === "all" || (rating === "unrated" ? c.rating === 0 : c.rating >= Number(rating))) &&
    (!tag || c.tags.includes(tag))), [candidates, q, rating, tag]);

  const avg = Math.round(list.reduce((s, c) => s + c.overall, 0) / (list.length || 1));
  const idx = list.findIndex((c) => c.id === openId);
  const open = idx >= 0 ? list[idx] : undefined;
  const stats = [["Total Candidates", list.length], ["Average Score", `${avg}%`], ["Shortlisted", list.filter((c) => c.status === "Shortlisted").length], ["Scored 70%+", list.filter((c) => c.overall >= 70).length]] as const;

  return (
    <Page sidebar={<TagSidebar active={tag} onSelect={setTag} />}>
      <div className="grid grid-cols-4 gap-4">
        {stats.map(([k, v]) => (
          <div key={k} className="rounded-lg border bg-card p-5"><p className="text-sm text-muted-foreground">{k}</p><p className="mt-2 text-3xl font-bold text-brand">{v}</p></div>
        ))}
      </div>
      <div className="mt-6 flex gap-3">
        <div className="relative flex-1"><Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search candidates..." className="w-full rounded-md border bg-card py-2 pl-9 pr-3 text-sm" /></div>
        <select value={rating} onChange={(e) => setRating(e.target.value)} className="rounded-md border bg-card px-3 text-sm">
          <option value="all">All Ratings</option>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n}+ stars</option>)}<option value="unrated">Unrated</option>
        </select>
        <button onClick={() => list[0] && setOpenId(list[0].id)} className="flex items-center gap-1 rounded-md bg-warn px-4 text-sm font-semibold text-primary-foreground"><Zap className="h-4 w-4" />Quick Review</button>
      </div>
      <div className="mt-4 overflow-x-auto rounded-lg border bg-card">
        <table className="w-full text-sm">
          <thead className="border-b text-left text-xs font-semibold tracking-wider text-muted-foreground">
            <tr>{["CANDIDATE", "POSTING", "OVERALL SCORE", "COGNITIVE TEST", "KNOWLEDGE TEST", "VIDEO INTERVIEW", "DATE COMPLETED", "RATING", "STATUS"].map((h) => <th key={h} className="px-4 py-4">{h}</th>)}</tr>
          </thead>
          <tbody>
            {list.map((c) => {
              const n = getHighlights(c).length;
              return (
                <tr key={c.id} onClick={() => setOpenId(c.id)} className="cursor-pointer border-b hover:bg-brand-soft/50">
                  <td className="px-4 py-4"><p className="font-semibold">{c.name}</p>
                    <div className="mt-1 flex gap-1">{c.tags.map((t) => <span key={t} className="rounded-full bg-muted px-2 text-[10px]">{t}</span>)}</div></td>
                  <td className="px-4">{c.posting}</td>
                  <td className="px-4"><p className="font-semibold">{c.overall}%</p><div className="mt-1 h-1 w-16 rounded bg-muted"><div className="h-1 rounded bg-success" style={{ width: `${c.overall}%` }} /></div></td>
                  <td className="px-4">{c.cognitive}%</td><td className="px-4">{c.knowledge}%</td>
                  <td className="px-4">
                    <span className="rounded-full bg-success-soft px-2 py-0.5 text-xs font-semibold text-success">Submitted</span>
                    <Tooltip><TooltipTrigger asChild><span className="mt-1 flex w-fit items-center gap-1 text-[10px] text-signal-ai"><Sparkles className="h-3 w-3 text-signal-choice" />Signal</span></TooltipTrigger>
                      <TooltipContent>{n === 2 ? "2 responses highlighted for review" : "1 response highlighted for review"}</TooltipContent></Tooltip>
                  </td>
                  <td className="px-4">{c.date}</td>
                  <td className="px-4"><Stars value={c.rating} onChange={(r) => update(c.id, { rating: r })} /></td>
                  <td className="px-4" onClick={(e) => e.stopPropagation()}>
                    <select value={c.status} onChange={(e) => update(c.id, { status: e.target.value as typeof c.status })} className="rounded-full border bg-success-soft px-2 py-0.5 text-xs font-semibold text-success">
                      {STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="py-3 text-center text-sm text-muted-foreground">Showing {list.length} of {candidates.length} candidates</p>
      </div>
      {open && (
        <CandidatePanel c={open} onClose={() => setOpenId(null)}
          onPrev={idx > 0 ? () => setOpenId(list[idx - 1]!.id) : undefined}
          onNext={idx < list.length - 1 ? () => setOpenId(list[idx + 1]!.id) : undefined} />
      )}
    </Page>
  );
}
