import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ChevronRight, Clock3, Search, Sparkles, Users, Video } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { SpotlightDrawer } from "@/components/spotlight/SpotlightDrawer";
import { SpotlightHeader } from "@/components/spotlight/SpotlightHeader";
import { Stars } from "@/components/gintern/Stars";
import { useI18n } from "@/lib/i18n";
import { useSpotlightI18n } from "@/lib/spotlight-i18n";
import { useSpotlightStore } from "@/lib/spotlight-store";
import { STATUSES, type Status } from "@/lib/candidates";

export const Route = createFileRoute("/spotlight/")({
  component: SpotlightPage,
  head: () => ({
    meta: [
      { title: "G’intern Spotlight · GeoComply candidate review" },
      { name: "description", content: "Explore a focused three-column candidate review workspace with plain-language SpotPick explanations, common response themes, and read-only Quick Compare." },
      { property: "og:title", content: "G’intern Spotlight · GeoComply candidate review" },
      { property: "og:description", content: "Review video evidence, documents, and candidate evaluations in one focused GeoComply workspace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

function SpotlightPage() {
  const { t, status: statusLabel, tag: tagLabel, date } = useI18n();
  const { st } = useSpotlightI18n();
  const { candidates, updateCandidate } = useSpotlightStore();
  const [search, setSearch] = useState("");
  const [rating, setRating] = useState(0);
  const [status, setStatus] = useState<"All" | Status>("All");
  const [role, setRole] = useState("All");
  const [sort, setSort] = useState<"score" | "name" | "date">("score");
  const [activeId, setActiveId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return candidates.filter((candidate) => {
      if (query && ![candidate.id, candidate.name, candidate.email, ...candidate.tags].join(" ").toLowerCase().includes(query)) return false;
      if (rating && candidate.rating < rating) return false;
      if (status !== "All" && candidate.status !== status) return false;
      if (role !== "All" && candidate.stream !== role) return false;
      return true;
    }).sort((a, b) => sort === "name" ? a.name.localeCompare(b.name) : sort === "date" ? new Date(b.date).getTime() - new Date(a.date).getTime() : b.overall - a.overall || a.id.localeCompare(b.id));
  }, [candidates, rating, role, search, sort, status]);

  const active = candidates.find((candidate) => candidate.id === activeId);
  const shortlisted = candidates.filter((candidate) => candidate.status === "Shortlisted").length;
  const average = Math.round(candidates.reduce((sum, candidate) => sum + candidate.overall, 0) / candidates.length);
  const maya = candidates.find((candidate) => candidate.id === "014") ?? candidates[0];
  const openQuickReview = () => { setSearch(""); setRating(0); setStatus("All"); setRole("All"); setSort("score"); setActiveId("014"); };

  return (
    <div data-testid="spotlight-dashboard" className="min-h-screen bg-geo-canvas font-spotlight text-geo-ink">
      <SpotlightHeader />
      <main>
        <section className="geo-dots bg-geo-midnight text-geo-on-dark">
          <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-10 lg:grid-cols-[1fr_360px] lg:items-end lg:px-8 lg:py-12">
            <div className="max-w-3xl"><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-geo-orange">{st("hero.eyebrow")}</p><h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl">{st("hero.title")}</h1><p className="mt-4 max-w-2xl text-sm leading-6 text-geo-on-dark/60">{st("hero.subtitle")}</p><div className="mt-6 flex flex-wrap gap-3"><button onClick={openQuickReview} className="flex items-center gap-2 rounded-lg bg-geo-orange px-4 py-2.5 text-sm font-semibold text-geo-on-dark transition hover:bg-geo-orange-soft">{t("dashboard.quickReview")}<ArrowRight className="h-4 w-4" /></button><Link to="/spotlight/pick" className="rounded-lg border border-geo-on-dark/20 px-4 py-2.5 text-sm font-semibold text-geo-on-dark transition hover:bg-geo-on-dark/10">{st("nav.applicant")}</Link></div></div>
            {maya && <button onClick={openQuickReview} className="group rounded-2xl border border-geo-on-dark/15 bg-geo-on-dark/[0.06] p-5 text-left backdrop-blur-sm transition hover:border-geo-orange/50"><div className="flex items-center justify-between"><span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-geo-orange"><Sparkles className="h-4 w-4" />{st("dashboard.spotlight")}</span><ChevronRight className="h-4 w-4 text-geo-on-dark/40 transition group-hover:translate-x-1" /></div><div className="mt-5 flex items-end justify-between"><div><p className="font-display text-xl font-semibold">{maya.name}</p><p className="mt-1 text-xs text-geo-on-dark/50">{st("dashboard.candidateId", { id: maya.id })} · Q3 {st("video.spotPick")}</p></div><span className="font-display text-4xl font-semibold">{maya.overall}<span className="text-base text-geo-on-dark/40">%</span></span></div><p className="mt-4 line-clamp-2 text-xs leading-5 text-geo-on-dark/55">{st("video.spotSummary")}</p></button>}
          </div>
        </section>

        <section className="border-b border-geo-line bg-card"><div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-6 px-5 py-5 sm:grid-cols-4 lg:px-8"><Stat icon={<Users />} label={t("dashboard.total")} value={candidates.length} /><Stat icon={<CheckCircle2 />} label={t("panel.videoSubmitted")} value={candidates.length} /><Stat icon={<Sparkles />} label={t("dashboard.shortlisted")} value={shortlisted} /><Stat icon={<Clock3 />} label={t("dashboard.average")} value={`${average}%`} /></div></section>

        <section className="mx-auto max-w-[1600px] px-5 py-7 lg:px-8">
          <div className="rounded-2xl border border-geo-line bg-card shadow-sm">
            <div className="flex flex-col gap-3 border-b border-geo-line p-4 xl:flex-row xl:items-center">
              <div className="relative min-w-0 flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-geo-muted" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t("dashboard.search")} className="w-full rounded-lg border border-geo-line bg-geo-canvas py-2.5 pl-9 pr-3 text-sm outline-none placeholder:text-geo-muted focus:border-geo-blue focus:bg-card" /></div>
              <div className="flex flex-wrap gap-2">
                <select aria-label={st("dashboard.role")} value={role} onChange={(event) => setRole(event.target.value)} className="rounded-lg border border-geo-line bg-card px-3 py-2.5 text-xs text-geo-ink"><option value="All">{st("dashboard.allRoles")}</option><option value="Marketing Automation Intern">Marketing Automation Intern</option></select>
                <select aria-label={t("dashboard.status")} value={status} onChange={(event) => setStatus(event.target.value as "All" | Status)} className="rounded-lg border border-geo-line bg-card px-3 py-2.5 text-xs text-geo-ink"><option value="All">{st("dashboard.allStatuses")}</option>{STATUSES.map((value) => <option key={value} value={value}>{statusLabel(value)}</option>)}</select>
                <select aria-label={st("dashboard.sort")} value={sort} onChange={(event) => setSort(event.target.value as typeof sort)} className="rounded-lg border border-geo-line bg-card px-3 py-2.5 text-xs text-geo-ink"><option value="score">{st("dashboard.sortScore")}</option><option value="name">{st("dashboard.sortName")}</option><option value="date">{st("dashboard.sortDate")}</option></select>
                <div className="flex items-center gap-1 rounded-lg border border-geo-line px-2"><Stars value={rating} onChange={setRating} /><span className="pr-1 text-[10px] text-geo-muted">{rating ? t("dashboard.starsMin", { count: rating }) : t("dashboard.allRatings")}</span></div>
              </div>
            </div>
            <div className="flex items-center justify-between px-4 py-3"><p className="text-xs text-geo-muted">{t("dashboard.showing", { shown: filtered.length, total: candidates.length })}</p><span className="text-[10px] text-geo-muted">{t("dashboard.review")}</span></div>
            <div className="hidden overflow-x-auto lg:block"><table className="w-full text-left"><thead><tr className="border-y border-geo-line bg-geo-canvas text-[10px] uppercase tracking-[0.12em] text-geo-muted"><th className="px-5 py-3 font-medium">{t("dashboard.candidate")}</th><th className="px-3 py-3 font-medium">{t("panel.dateCompleted")}</th><th className="px-3 py-3 font-medium">{t("panel.tags")}</th><th className="px-3 py-3 font-medium">{t("dashboard.overall")}</th><th className="px-3 py-3 font-medium">{t("dashboard.rating")}</th><th className="px-3 py-3 font-medium">{t("dashboard.status")}</th><th className="px-5 py-3"><span className="sr-only">{t("dashboard.review")}</span></th></tr></thead><tbody>{filtered.map((candidate) => <tr key={candidate.id} onClick={() => setActiveId(candidate.id)} className="cursor-pointer border-b border-geo-line/70 transition last:border-0 hover:bg-geo-blue/[0.035]"><td className="px-5 py-4"><div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-geo-blue/10 text-xs font-semibold text-geo-blue">{candidate.name.split(" ").map((part) => part[0]).join("")}</div><div><div className="flex items-center gap-2"><p className="text-sm font-semibold text-geo-ink">{candidate.name}</p>{candidate.id === "014" && <Sparkles className="h-3.5 w-3.5 text-geo-orange" />}</div><p className="mt-0.5 text-[10px] text-geo-muted">{st("dashboard.candidateId", { id: candidate.id })} · {candidate.email}</p></div></div></td><td className="px-3 py-4 text-xs text-geo-muted">{date(candidate.date)}</td><td className="max-w-40 px-3 py-4"><div className="flex flex-wrap gap-1">{candidate.tags.length ? candidate.tags.slice(0, 2).map((tagName) => <span key={tagName} className="rounded-full bg-geo-canvas px-2 py-1 text-[9px] text-geo-muted">{tagLabel(tagName)}</span>) : <span className="text-geo-muted">—</span>}</div></td><td className="px-3 py-4"><span className="font-display text-lg font-semibold text-geo-blue">{candidate.overall}%</span></td><td className="px-3 py-4" onClick={(event) => event.stopPropagation()}><Stars value={candidate.rating} onChange={(value) => updateCandidate(candidate.id, { rating: value })} /></td><td className="px-3 py-4"><span className="rounded-full border border-geo-line px-2.5 py-1 text-[10px] font-medium text-geo-ink">{statusLabel(candidate.status)}</span></td><td className="px-5 py-4 text-right"><ChevronRight className="ml-auto h-4 w-4 text-geo-muted" /></td></tr>)}</tbody></table></div>
            <div className="divide-y divide-geo-line lg:hidden">{filtered.map((candidate) => <div key={candidate.id} role="button" tabIndex={0} onClick={() => setActiveId(candidate.id)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setActiveId(candidate.id); }} className="flex w-full cursor-pointer items-center gap-3 p-4 text-left"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-geo-blue/10 text-xs font-semibold text-geo-blue">{candidate.name.split(" ").map((part) => part[0]).join("")}</div><div className="min-w-0 flex-1"><div className="flex items-center justify-between gap-2"><p className="truncate text-sm font-semibold">{candidate.name}</p><span className="font-display text-lg font-semibold text-geo-blue">{candidate.overall}%</span></div><p className="mt-1 text-[10px] text-geo-muted">{st("dashboard.candidateId", { id: candidate.id })} · {statusLabel(candidate.status)}</p><div className="mt-2 flex items-center justify-between"><Stars value={candidate.rating} onChange={(value) => updateCandidate(candidate.id, { rating: value })} /><Video className="h-4 w-4 text-geo-muted" /></div></div></div>)}</div>
            {!filtered.length && <p className="p-12 text-center text-sm text-geo-muted">{t("dashboard.empty")}</p>}
          </div>
          <p className="mt-4 text-center text-[10px] leading-5 text-geo-muted">All applicants, scores, transcripts, and documents are fictional demo content. Lever actions and analysis are simulated.</p>
        </section>
      </main>
      {active && <SpotlightDrawer candidate={active} queue={filtered.some((candidate) => candidate.id === active.id) ? filtered : candidates} roster={candidates} onClose={() => setActiveId(null)} onSelect={setActiveId} />}
    </div>
  );
}

function Stat({ icon, label, value }: { icon: ReactNode; label: string; value: number | string }) {
  return <div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-lg bg-geo-blue/10 text-geo-blue [&>svg]:h-4 [&>svg]:w-4">{icon}</div><div><p className="text-[10px] uppercase tracking-wider text-geo-muted">{label}</p><p className="mt-0.5 font-display text-xl font-semibold text-geo-ink">{value}</p></div></div>;
}
