import { createFileRoute } from "@tanstack/react-router";
import { Page, TagSidebar } from "@/components/gintern/Shell";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/assessments")({
  head: () => ({
    meta: [
      { title: "Assessments · G'intern Prototype" },
      { name: "description", content: "Assessment streams in the G'intern Signal Discovery prototype." },
      { property: "og:title", content: "Assessments · G'intern Prototype" },
      { property: "og:description", content: "Assessment streams and question sets." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Assessments,
});

function Assessments() {
  const { candidates } = useStore();
  const streams = [...new Set(candidates.map((c) => c.stream))];
  return (
    <Page sidebar={<TagSidebar />}>
      <h1 className="mb-4 text-2xl font-bold">Assessments</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {streams.map((s) => (
          <div key={s} className="rounded-lg border bg-card p-5">
            <p className="font-semibold">{s}</p>
            <p className="text-sm text-muted-foreground">Cognitive test · Knowledge test · 5-question video interview</p>
            <p className="mt-3 text-sm"><span className="font-bold text-brand">{candidates.filter((c) => c.stream === s).length}</span> candidates · Signal Discovery enabled</p>
          </div>
        ))}
      </div>
    </Page>
  );
}
