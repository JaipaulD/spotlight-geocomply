import { Link } from "@tanstack/react-router";
import { Settings, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { TAGS } from "@/lib/candidates";
import { useStore } from "@/lib/store";

export function Header() {
  const nav = "pb-3 pt-3 text-[15px] font-medium border-b-2 border-transparent text-muted-foreground";
  return (
    <header className="sticky top-0 z-30 border-b bg-card">
      <div className="flex h-16 items-center gap-8 px-6">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-primary-foreground"><ShieldCheck className="h-5 w-5" /></span>
          <span className="text-xl font-extrabold text-brand">G'intern</span>
        </div>
        <nav className="flex gap-6 self-end">
          <Link to="/" className={nav} activeOptions={{ exact: true }} activeProps={{ className: "!border-brand !text-brand" }}>Dashboard</Link>
          <Link to="/assessments" className={nav} activeProps={{ className: "!border-brand !text-brand" }}>Assessments</Link>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <button className="flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm text-muted-foreground"><Settings className="h-4 w-4" />Access</button>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-brand font-semibold text-primary-foreground">E</span>
        </div>
      </div>
      <div className="border-t bg-brand-soft px-6 py-1 text-center text-[11px] text-muted-foreground">Prototype · fictional candidates, sample footage, simulated AI suggestions. No real Lever sync.</div>
    </header>
  );
}

export function TagSidebar({ active, onSelect }: { active?: string | null; onSelect?: (t: string | null) => void }) {
  const { candidates } = useStore();
  return (
    <aside className="w-64 shrink-0 border-r bg-card p-5">
      <p className="mb-3 text-xs font-semibold tracking-wider text-muted-foreground">TAGS</p>
      <ul className="space-y-1">
        {TAGS.map((t) => (
          <li key={t.name}>
            <button onClick={() => onSelect?.(active === t.name ? null : t.name)} className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm ${active === t.name ? "bg-brand-soft text-brand" : ""}`}>
              <span className={`h-2 w-2 rounded-full ${t.dot}`} />{t.name}
              <span className="ml-auto rounded-full bg-muted px-2 text-xs text-muted-foreground">{candidates.filter((c) => c.tags.includes(t.name)).length}</span>
            </button>
          </li>
        ))}
      </ul>
      <button className="mt-3 w-full rounded-md border border-dashed px-3 py-2 text-left text-sm text-muted-foreground">+ New tag</button>
    </aside>
  );
}

export function Page({ children, sidebar }: { children: ReactNode; sidebar: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">{sidebar}<main className="min-w-0 flex-1 p-6">{children}</main></div>
    </div>
  );
}
