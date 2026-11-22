import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, ChevronRight, Clock3, Play, Plus, Search, Sparkles, Tags, Users, Video, X } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { SpotlightDrawer } from "@/components/spotlight/SpotlightDrawer";
import { SpotlightHeader } from "@/components/spotlight/SpotlightHeader";
import { Stars } from "@/components/gintern/Stars";
import { useI18n } from "@/lib/i18n";
import { useSpotlightI18n } from "@/lib/spotlight-i18n";
import { useSpotlightStore } from "@/lib/spotlight-store";
import { STATUSES, type Status } from "@/lib/candidates";
import {
  availableSpotlightTags,
  filterSpotlightCandidates,
  quickReviewCandidate,
  sortSpotlightCandidates,
  spotlightDashboardStats,
  spotlightTagCounts,
  type SpotlightSort,
} from "@/lib/spotlight-dashboard";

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
  const { candidates, customTags, updateCandidate, addCustomTag } = useSpotlightStore();
  const [search, setSearch] = useState("");
  const [rating, setRating] = useState(0);
  const [status, setStatus] = useState<"All" | Status>("All");
  const [role, setRole] = useState("All");
  const [selectedTag, setSelectedTag] = useState("All");
  const [sort, setSort] = useState<SpotlightSort>("score");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [newTag, setNewTag] = useState("");
  const [showTagForm, setShowTagForm] = useState(false);

  const filters = { search, rating, status, role };
  const tagBase = useMemo(() => filterSpotlightCandidates(candidates, { ...filters, tag: "All" }), [candidates, search, rating, status, role]);
  const filtered = useMemo(() => sortSpotlightCandidates(filterSpotlightCandidates(candidates, { ...filters, tag: selectedTag }), sort), [candidates, search, rating, status, role, selectedTag, sort]);
  const tags = availableSpotlightTags(candidates, customTags);
  const tagCounts = spotlightTagCounts(tagBase, tags);
  const stats = spotlightDashboardStats(candidates);
  const active = candidates.find((candidate) => candidate.id === activeId);

  const createTag = () => {
    const value = newTag.trim();
    if (!value) return;
    addCustomTag(value);
    setNewTag("");
    setShowTagForm(false);
  };
  const startQuickReview = () => {
    const candidate = quickReviewCandidate(filtered);
    if (candidate) setActiveId(candidate.id);
  };

  return (
    <div data-testid="spotlight-dashboard" className="min-h-screen bg-geo-canvas font-spotlight text-geo-ink">
      <SpotlightHeader />
      <main>
        <h1 className="sr-only">{st("nav.spotlight")}</h1>
        <section className="border-b border-geo-line bg-card">
          <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-6 px-5 py-5 sm:grid-cols-4 lg:px-8">
            <Stat icon={<Users />} label={t("dashboard.total")} value={stats.total} />
            <Stat icon={<Clock3 />} label={t("dashboard.average")} value={`${stats.average}%`} />
            <Stat icon={<Sparkles />} label={t("dashboard.shortlisted")} value={stats.shortlisted} />
            <Stat icon={<CheckCircle2 />} label={t("dashboard.highScores")} value={stats.highScores} />
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-5 py-7 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-geo-line bg-card shadow-sm">
            <div className="flex flex-col gap-3 border-b border-geo-line p-4 xl:flex-row xl:items-center">
              <div className="relative min-w-0 flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-geo-muted" /><input value={search} suppressHydrationWarning onChange={(event) => setSearch(event.target.value)} placeholder={t("dashboard.search")} className="w-full rounded-lg border border-geo-line bg-geo-canvas py-2.5 pl-9 pr-3 text-sm outline-none placeholder:text-geo-muted focus:border-geo-blue focus:bg-card" /></div>
              <div className="flex flex-wrap items-center gap-2">
                <select aria-label={st("dashboard.role")} value={role} onChange={(event) => setRole(event.target.value)} className="rounded-lg border border-geo-line bg-card px-3 py-2.5 text-xs text-geo-ink"><option value="All">{st("dashboard.allRoles")}</option><option value="Marketing Automation Intern">Marketing Automation Intern</option></select>
                <select aria-label={t("dashboard.status")} value={status} onChange={(event) => setStatus(event.target.value as "All" | Status)} className="rounded-lg border border-geo-line bg-card px-3 py-2.5 text-xs text-geo-ink"><option value="All">{st("dashboard.allStatuses")}</option>{STATUSES.map((value) => <option key={value} value={value}>{statusLabel(value)}</option>)}</select>
                <select aria-label={st("dashboard.sort")} value={sort} onChange={(event) => setSort(event.target.value as SpotlightSort)} className="rounded-lg border border-geo-line bg-card px-3 py-2.5 text-xs text-geo-ink"><option value="score">{st("dashboard.sortScore")}</option><option value="name">{st("dashboard.sortName")}</option><option value="date">{st("dashboard.sortDate")}</option></select>
                <div className="flex items-center gap-1 rounded-lg border border-geo-line px-2"><Stars value={rating} onChange={setRating} /><span className="pr-1 text-xs text-geo-muted">{rating ? t("dashboard.starsMin", { count: rating }) : t("dashboard.allRatings")}</span></div>
                <button onClick={startQuickReview} disabled={!filtered.length} className="flex items-center gap-2 rounded-lg bg-geo-blue px-4 py-2.5 text-sm font-semibold text-geo-on-dark hover:bg-geo-blue-dark disabled:opacity-40"><Play className="h-4 w-4" />{t("dashboard.quickReview")}</button>
              </div>
            </div>

            <div className="grid lg:grid-cols-[220px_minmax(0,1fr)]">
              <aside className="border-b border-geo-line p-4 lg:border-b-0 lg:border-r" aria-label={t("panel.tags")}>
                <div className="flex items-center justify-between"><h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-geo-muted"><Tags className="h-4 w-4 text-geo-blue" />{t("panel.tags")}</h2><button onClick={() => setShowTagForm((value) => !value)} aria-label={st("dashboard.addNewTag")} className="rounded-md p-1 text-geo-blue hover:bg-geo-blue/10"><Plus className="h-4 w-4" /></button></div>
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
                  <TagFilter label={t("dashboard.allTags")} count={tagBase.length} selected={selectedTag === "All"} onClick={() => setSelectedTag("All")} />
                  {tags.map((tagName) => <TagFilter key={tagName} label={tagLabel(tagName)} count={tagCounts[tagName] ?? 0} selected={selectedTag === tagName} onClick={() => setSelectedTag(tagName)} />)}
                </div>
                {showTagForm && <div className="mt-3 rounded-lg border border-geo-line bg-geo-canvas p-2"><label htmlFor="new-dashboard-tag" className="text-xs font-semibold text-geo-ink">{st("dashboard.addNewTag")}</label><input id="new-dashboard-tag" autoFocus value={newTag} onChange={(event) => setNewTag(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") createTag(); }} placeholder={st("dashboard.newTagPlaceholder")} className="mt-2 w-full rounded-md border border-geo-line bg-card px-2.5 py-2 text-sm outline-none focus:border-geo-blue" /><div className="mt-2 flex gap-2"><button onClick={createTag} disabled={!newTag.trim()} className="rounded-md bg-geo-blue px-2.5 py-1.5 text-xs font-semibold text-geo-on-dark disabled:opacity-40">{st("eval.addTag")}</button><button onClick={() => { setShowTagForm(false); setNewTag(""); }} className="rounded-md border border-geo-line bg-card px-2.5 py-1.5 text-xs">{st("eval.cancel")}</button></div></div>}
              </aside>

              <div className="min-w-0">
                <div className="flex items-center justify-between gap-3 px-4 py-3"><p className="text-xs text-geo-muted">{t("dashboard.showing", { shown: filtered.length, total: candidates.length })}</p>{selectedTag !== "All" && <button onClick={() => setSelectedTag("All")} className="flex items-center gap-1 text-xs font-semibold text-geo-blue"><X className="h-3.5 w-3.5" />{t("dashboard.clear")}</button>}</div>
                <div className="hidden overflow-x-auto lg:block">
                  <table className="w-full min-w-[1220px] text-left"><thead><tr className="border-y border-geo-line bg-geo-canvas text-xs uppercase tracking-[0.1em] text-geo-muted"><th className="px-4 py-3 font-medium">{t("dashboard.candidate")}</th><th className="px-3 py-3 font-medium">{st("dashboard.posting")}</th><th className="px-3 py-3 font-medium">{t("dashboard.overall")}</th><th className="px-3 py-3 font-medium">{t("dashboard.cognitive")}</th><th className="px-3 py-3 font-medium">{t("dashboard.knowledge")}</th><th className="px-3 py-3 font-medium">{st("dashboard.videoInterview")}</th><th className="px-3 py-3 font-medium">{t("panel.dateCompleted")}</th><th className="px-3 py-3 font-medium">{t("dashboard.rating")}</th><th className="px-3 py-3 font-medium">{t("dashboard.status")}</th><th className="px-4 py-3"><span className="sr-only">{t("dashboard.review")}</span></th></tr></thead>
                    <tbody>{filtered.map((candidate) => <tr key={candidate.id} tabIndex={0} aria-label={`${t("dashboard.review")}: ${candidate.name}`} onClick={() => setActiveId(candidate.id)} onKeyDown={(event) => { if (event.key === "Enter") setActiveId(candidate.id); }} className="cursor-pointer border-b border-geo-line/70 outline-none transition last:border-0 hover:bg-geo-blue/[0.035] focus:bg-geo-blue/[0.055]">
                      <td className="px-4 py-4"><div className="flex items-center gap-3"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-geo-blue/10 text-xs font-semibold text-geo-blue">{candidate.name.split(" ").map((part) => part[0]).join("")}</div><div><div className="flex items-center gap-2"><p className="text-sm font-semibold text-geo-ink">{candidate.name}</p>{candidate.id === "014" && <Sparkles className="h-3.5 w-3.5 text-geo-orange" />}</div><p className="mt-0.5 text-xs text-geo-muted">{st("dashboard.candidateId", { id: candidate.id })} · {candidate.email}</p></div></div></td>
                      <td className="max-w-56 px-3 py-4"><p className="text-xs font-medium leading-5 text-geo-ink">{candidate.posting}</p><p className="mt-1 text-xs text-geo-muted">{candidate.stream}</p></td>
                      <td className="px-3 py-4"><span className="font-display text-lg font-semibold text-geo-blue">{candidate.overall}%</span></td><td className="px-3 py-4 text-sm font-semibold text-geo-ink">{candidate.cognitive}%</td><td className="px-3 py-4 text-sm font-semibold text-geo-ink">{candidate.knowledge}%</td>
                      <td className="px-3 py-4"><span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-geo-ink"><Video className="h-4 w-4 text-geo-blue" />{candidate.videoSubmitted ? t("panel.videoSubmitted") : st("dashboard.notSubmitted")}</span></td>
                      <td className="whitespace-nowrap px-3 py-4 text-xs text-geo-muted">{date(candidate.date)}</td><td className="px-3 py-4" onClick={(event) => event.stopPropagation()}><Stars value={candidate.rating} onChange={(value) => updateCandidate(candidate.id, { rating: value })} /></td><td className="px-3 py-4"><span className="whitespace-nowrap rounded-full border border-geo-line px-2.5 py-1 text-xs font-medium text-geo-ink">{statusLabel(candidate.status)}</span></td><td className="px-4 py-4 text-right"><ChevronRight className="ml-auto h-4 w-4 text-geo-muted" /></td>
                    </tr>)}</tbody>
                  </table>
                </div>
                <div className="divide-y divide-geo-line lg:hidden">{filtered.map((candidate) => <div key={candidate.id} role="button" tabIndex={0} onClick={() => setActiveId(candidate.id)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setActiveId(candidate.id); }} className="flex w-full cursor-pointer items-center gap-3 p-4 text-left"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-geo-blue/10 text-xs font-semibold text-geo-blue">{candidate.name.split(" ").map((part) => part[0]).join("")}</div><div className="min-w-0 flex-1"><div className="flex items-center justify-between gap-2"><p className="truncate text-sm font-semibold">{candidate.name}</p><span className="font-display text-lg font-semibold text-geo-blue">{candidate.overall}%</span></div><p className="mt-1 text-xs text-geo-muted">{st("dashboard.candidateId", { id: candidate.id })} · {statusLabel(candidate.status)}</p><p className="mt-1 text-xs text-geo-muted">{t("dashboard.cognitive")} {candidate.cognitive}% · {t("dashboard.knowledge")} {candidate.knowledge}%</p><div className="mt-2 flex items-center justify-between"><Stars value={candidate.rating} onChange={(value) => updateCandidate(candidate.id, { rating: value })} /><span className="flex items-center gap-1 text-xs text-geo-muted"><Video className="h-4 w-4" />{candidate.videoSubmitted ? t("panel.videoSubmitted") : st("dashboard.notSubmitted")}</span></div></div></div>)}</div>
                {!filtered.length && <p className="p-12 text-center text-sm text-geo-muted">{t("dashboard.empty")}</p>}
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-xs leading-5 text-geo-muted">{st("dashboard.demoNotice")}</p>
        </section>
      </main>
      {active && <SpotlightDrawer candidate={active} queue={filtered.some((candidate) => candidate.id === active.id) ? filtered : candidates} roster={candidates} onClose={() => setActiveId(null)} onSelect={setActiveId} />}
    </div>
  );
}

function TagFilter({ label, count, selected, onClick }: { label: string; count: number; selected: boolean; onClick: () => void }) {
  return <button aria-pressed={selected} onClick={onClick} className={`flex shrink-0 items-center justify-between gap-4 rounded-lg border px-3 py-2 text-left text-xs font-medium lg:w-full ${selected ? "border-geo-blue bg-geo-blue/10 text-geo-blue" : "border-transparent text-geo-ink hover:bg-geo-canvas"}`}><span>{label}</span><span className={`rounded-full px-2 py-0.5 tabular-nums ${selected ? "bg-geo-blue text-geo-on-dark" : "bg-geo-canvas text-geo-muted"}`}>{count}</span></button>;
}

function Stat({ icon, label, value }: { icon: ReactNode; label: string; value: number | string }) {
  return <div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-lg bg-geo-blue/10 text-geo-blue [&>svg]:h-4 [&>svg]:w-4">{icon}</div><div><p className="text-xs uppercase tracking-wider text-geo-muted">{label}</p><p className="mt-0.5 font-display text-xl font-semibold text-geo-ink">{value}</p></div></div>;
}
