import { createFileRoute } from "@tanstack/react-router";
import { Check, FileQuestion, Users } from "lucide-react";
import { Page } from "@/components/gintern/Shell";
import { useI18n } from "@/lib/i18n";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/assessments")({
  head: () => ({
    meta: [
      { title: "Assessment Streams · G'intern" },
      { name: "description", content: "Multilingual assessment streams in the G'intern Signal Discovery prototype." },
      { property: "og:title", content: "Assessment Streams · G'intern" },
      { property: "og:description", content: "Assessment streams, question sets, and Signal Discovery status." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Assessments,
});

function Assessments() {
  const { candidates } = useStore();
  const { t } = useI18n();
  const streams = [...new Set(candidates.map((candidate) => candidate.stream))];
  return (
    <Page>
      <div className="max-w-2xl"><p className="mb-2 text-[11px] font-bold tracking-[0.16em] text-brand">{t("dashboard.eyebrow")}</p><h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t("assessments.title")}</h1><p className="mt-2 text-sm leading-6 text-muted-foreground">{t("assessments.subtitle")}</p></div>
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {streams.map((stream) => (
          <section key={stream} className="rounded-2xl border bg-card p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4"><span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand"><FileQuestion className="h-5 w-5" /></span><span className="inline-flex items-center gap-1.5 rounded-full bg-success-soft px-2.5 py-1 text-[11px] font-bold text-success"><Check className="h-3 w-3" />{t("assessments.enabled")}</span></div>
            <h2 className="mt-5 text-xl font-extrabold tracking-tight">{stream}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{t("assessments.streamDescription")}</p>
            <div className="mt-5 space-y-2 border-t pt-4 text-xs text-muted-foreground"><p className="flex items-center gap-2"><Users className="h-3.5 w-3.5" />{t("assessments.candidates", { count: candidates.filter((candidate) => candidate.stream === stream).length })}</p><p className="flex items-center gap-2"><FileQuestion className="h-3.5 w-3.5" />{t("assessments.questions")}</p></div>
          </section>
        ))}
      </div>
    </Page>
  );
}
