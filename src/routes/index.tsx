import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Play, Search, Sparkles, UserCheck, X } from "lucide-react";
import { useMemo, useState } from "react";
import { CandidatePanel } from "@/components/gintern/CandidatePanel";
import { Page } from "@/components/gintern/Shell";
import { Stars } from "@/components/gintern/Stars";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { STATUSES, TAGS, getHighlights, type Candidate } from "@/lib/candidates";
import { useI18n } from "@/lib/i18n";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "G'intern Candidates · Signal Discovery" },
      { name: "description", content: "A calm, multilingual candidate review dashboard with Signal Discovery." },
      { property: "og:title", content: "G'intern Candidates · Signal Discovery" },
      { property: "og:description", content: "Review key responses, compare assessment scores, and move candidates forward." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

function Avatar({ name }: { name: string }) {
  const initials = name.split(" ").map((part) => part[0]).join("").slice(0, 2);
  return <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-extrabold text-brand">{initials}</span>;
}

function StatusSelect({ candidate, compact = false }: { candidate: Candidate; compact?: boolean }) {
  const { update } = useStore();
  const { status, t } = useI18n();
  const tone = candidate.status === "Shortlisted" ? "bg-success-soft text-success" : candidate.status === "Rejected" ? "bg-destructive/10 text-destructive" : candidate.status === "New" ? "bg-brand-soft text-brand" : "bg-muted text-muted-foreground";
  return (
    <div className="relative w-fit" onClick={(event) => event.stopPropagation()}>
      <select aria-label={t("dashboard.status")} value={candidate.status} onChange={(event) => update(candidate.id, { status: event.target.value as Candidate["status"] })} className={`h-8 appearance-none rounded-full border-0 pl-3 pr-7 text-xs font-bold outline-none focus:ring-2 focus:ring-brand/20 ${tone} ${compact ? "max-w-36" : ""}`}>
        {STATUSES.map((value) => <option key={value} value={value}>{status(value)}</option>)}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2 top-2.5 h-3 w-3" />
    </div>
  );
}

function SignalPill({ candidate }: { candidate: Candidate }) {
  const { t } = useI18n();
  const count = getHighlights(candidate).length;
  const label = candidate.suggestedQ === null ? t("dashboard.choiceOnly") : count === 1 ? t("dashboard.signalCountOne") : t("dashboard.signalCount", { count });
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${candidate.suggestedQ === null ? "bg-signal-choice-soft text-signal-choice" : "bg-signal-ai-soft text-signal-ai"}`}>
          {candidate.suggestedQ === null ? <UserCheck className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}{label}
        </span>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

function Dashboard() {
  const { candidates, update } = useStore();
  const { t, tag, date } = useI18n();
  const [q, setQ] = useState("");
  const [rating, setRating] = useState("all");
  const [activeTag, setActiveTag] = useState("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const list = useMemo(() => candidates.filter((candidate) =>
    `${candidate.name} ${candidate.posting} ${candidate.email}`.toLowerCase().includes(q.toLowerCase()) &&
    (rating === "all" || (rating === "unrated" ? candidate.rating === 0 : candidate.rating >= Number(rating))) &&
    (activeTag === "all" || candidate.tags.includes(activeTag))), [candidates, q, rating, activeTag]);

  const avg = Math.round(list.reduce((sum, candidate) => sum + candidate.overall, 0) / (list.length || 1));
  const index = list.findIndex((candidate) => candidate.id === openId);
  const open = index >= 0 ? list[index] : undefined;
  const stats = [
    [t("dashboard.total"), list.length],
    [t("dashboard.average"), `${avg}%`],
    [t("dashboard.shortlisted"), list.filter((candidate) => candidate.status === "Shortlisted").length],
    [t("dashboard.highScores"), list.filter((candidate) => candidate.overall >= 70).length],
  ] as const;
  const filtered = q || rating !== "all" || activeTag !== "all";
  const clear = () => { setQ(""); setRating("all"); setActiveTag("all"); };
  const quickReview = () => {
    const next = list.find((candidate) => candidate.status === "New") ?? list[0];
    if (next) setOpenId(next.id);
  };

  return (
    <Page>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-[11px] font-bold tracking-[0.16em] text-brand">{t("dashboard.eyebrow")}</p>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t("dashboard.title")}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{t("dashboard.subtitle")}</p>
        </div>
        <button onClick={quickReview} disabled={!list.length} className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-primary-foreground shadow-sm transition hover:bg-brand/90 disabled:opacity-40"><Play className="h-4 w-4 fill-current" />{t("dashboard.quickReview")}</button>
      </div>

      <section className="mt-7 grid grid-cols-2 overflow-hidden rounded-2xl border bg-card shadow-sm md:grid-cols-4" aria-label="Candidate summary">
        {stats.map(([label, value], itemIndex) => (
          <div key={label} className={`px-5 py-4 sm:px-6 ${itemIndex % 2 === 1 ? "border-l" : ""} ${itemIndex > 1 ? "border-t md:border-t-0" : ""} ${itemIndex === 2 ? "md:border-l" : ""}`}>
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <p className="mt-1 text-2xl font-extrabold tracking-tight">{value}</p>
          </div>
        ))}
      </section>

      <section className="mt-6 rounded-2xl border bg-card shadow-sm">
        <div className="flex flex-col gap-3 border-b p-4 xl:flex-row xl:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
            <input suppressHydrationWarning value={q} onChange={(event) => setQ(event.target.value)} placeholder={t("dashboard.search")} className="h-10 w-full rounded-xl border bg-background pl-10 pr-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-brand focus:ring-2 focus:ring-brand/15" />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:flex">
            <select aria-label={t("dashboard.allTags")} value={activeTag} onChange={(event) => setActiveTag(event.target.value)} className="h-10 rounded-xl border bg-background px-3 text-sm outline-none focus:border-brand">
              <option value="all">{t("dashboard.allTags")}</option>
              {TAGS.map((item) => <option key={item.name} value={item.name}>{tag(item.name)}</option>)}
            </select>
            <select aria-label={t("dashboard.allRatings")} value={rating} onChange={(event) => setRating(event.target.value)} className="h-10 rounded-xl border bg-background px-3 text-sm outline-none focus:border-brand">
              <option value="all">{t("dashboard.allRatings")}</option>
              {[5, 4, 3, 2, 1].map((number) => <option key={number} value={number}>{t("dashboard.starsMin", { count: number })}</option>)}
              <option value="unrated">{t("dashboard.unrated")}</option>
            </select>
          </div>
          {filtered && <button onClick={clear} className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground"><X className="h-3.5 w-3.5" />{t("dashboard.clear")}</button>}
        </div>

        {list.length > 0 ? (
          <>
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full text-sm">
                <thead className="bg-muted/45 text-left text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  <tr>
                    {[t("dashboard.candidate"), t("dashboard.overall"), t("dashboard.testScores"), t("dashboard.signals"), t("dashboard.rating"), t("dashboard.status")].map((heading) => <th key={heading} className="px-5 py-3.5">{heading}</th>)}
                    <th className="w-20 px-5 py-3.5"><span className="sr-only">{t("dashboard.review")}</span></th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((candidate) => (
                    <tr key={candidate.id} onClick={() => setOpenId(candidate.id)} className="group cursor-pointer border-t transition-colors first:border-t-0 hover:bg-brand-soft/35">
                      <td className="max-w-72 px-5 py-4">
                        <div className="flex items-center gap-3"><Avatar name={candidate.name} /><div className="min-w-0"><p className="truncate font-bold">{candidate.name}</p><p className="mt-0.5 truncate text-xs text-muted-foreground">{candidate.stream}</p><p className="mt-0.5 text-[11px] text-muted-foreground">{t("dashboard.completed", { date: date(candidate.date) })}</p></div></div>
                      </td>
                      <td className="px-5 py-4"><p className="text-lg font-extrabold">{candidate.overall}<span className="text-xs font-semibold text-muted-foreground">%</span></p><div className="mt-1.5 h-1.5 w-20 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-brand" style={{ width: `${candidate.overall}%` }} /></div></td>
                      <td className="px-5 py-4 text-xs"><p><span className="text-muted-foreground">{t("dashboard.cognitive")}</span> <strong>{candidate.cognitive}%</strong></p><p className="mt-1.5"><span className="text-muted-foreground">{t("dashboard.knowledge")}</span> <strong>{candidate.knowledge}%</strong></p></td>
                      <td className="px-5 py-4"><SignalPill candidate={candidate} /></td>
                      <td className="px-5 py-4"><Stars value={candidate.rating} onChange={(value) => update(candidate.id, { rating: value })} /></td>
                      <td className="px-5 py-4"><StatusSelect candidate={candidate} /></td>
                      <td className="px-5 py-4"><button onClick={(event) => { event.stopPropagation(); setOpenId(candidate.id); }} className="inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-xs font-bold text-brand opacity-80 transition group-hover:border-brand/25 group-hover:bg-card group-hover:opacity-100">{t("dashboard.review")}<ArrowRight className="h-3.5 w-3.5" /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="divide-y lg:hidden">
              {list.map((candidate) => (
                <article key={candidate.id} className="p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <Avatar name={candidate.name} />
                    <button onClick={() => setOpenId(candidate.id)} className="min-w-0 flex-1 text-left"><p className="truncate font-bold">{candidate.name}</p><p className="mt-0.5 truncate text-xs text-muted-foreground">{candidate.stream}</p><p className="mt-1 text-[11px] text-muted-foreground">{t("dashboard.completed", { date: date(candidate.date) })}</p></button>
                    <div className="text-right"><p className="text-xl font-extrabold">{candidate.overall}%</p><p className="text-[10px] uppercase tracking-wide text-muted-foreground">{t("dashboard.overall")}</p></div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-2"><SignalPill candidate={candidate} /><StatusSelect candidate={candidate} compact /></div>
                  <div className="mt-4 flex items-end justify-between gap-3"><Stars value={candidate.rating} onChange={(value) => update(candidate.id, { rating: value })} /><button onClick={() => setOpenId(candidate.id)} className="inline-flex items-center gap-1.5 rounded-lg bg-brand-soft px-3.5 py-2 text-xs font-bold text-brand">{t("dashboard.review")}<ArrowRight className="h-3.5 w-3.5" /></button></div>
                </article>
              ))}
            </div>
          </>
        ) : (
          <div className="px-6 py-16 text-center"><Search className="mx-auto h-7 w-7 text-muted-foreground" /><h2 className="mt-4 font-bold">{t("dashboard.empty")}</h2><p className="mt-1 text-sm text-muted-foreground">{t("dashboard.emptyHint")}</p><button onClick={clear} className="mt-5 rounded-lg border px-4 py-2 text-sm font-semibold">{t("dashboard.clear")}</button></div>
        )}
        <p className="border-t px-5 py-3 text-xs text-muted-foreground">{t("dashboard.showing", { shown: list.length, total: candidates.length })}</p>
      </section>

      {open && <CandidatePanel c={open} onClose={() => setOpenId(null)} onPrev={index > 0 ? () => setOpenId(list[index - 1]!.id) : undefined} onNext={index < list.length - 1 ? () => setOpenId(list[index + 1]!.id) : undefined} />}
    </Page>
  );

}
