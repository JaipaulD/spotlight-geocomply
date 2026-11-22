import { Link } from "@tanstack/react-router";
import { ChevronDown, Languages, Settings, ShieldCheck, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { LANGUAGES, useI18n, type Language } from "@/lib/i18n";

export function Header() {
  const { language, setLanguage, t } = useI18n();
  const nav = "relative flex h-16 items-center text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground";
  return (
    <header className="sticky top-0 z-30 border-b bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-5 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="G'intern home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-primary-foreground shadow-sm"><ShieldCheck className="h-5 w-5" /></span>
          <span className="text-lg font-extrabold tracking-tight">G'intern</span>
        </Link>
        <span className="hidden rounded-full border bg-muted px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground md:inline-flex">{t("header.prototype")}</span>
        <nav className="ml-2 flex h-full gap-5 sm:ml-6 sm:gap-7">
          <Link to="/" className={nav} activeOptions={{ exact: true }} activeProps={{ className: "text-brand after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-brand" }}>{t("nav.dashboard")}</Link>
          <Link to="/assessments" className={nav} activeProps={{ className: "text-brand after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-brand" }}>{t("nav.assessments")}</Link>
          <Link to="/spotlight" className="relative flex h-16 items-center gap-1.5 text-sm font-semibold text-geo-orange transition-colors hover:text-geo-orange-soft"><Sparkles className="h-4 w-4" /><span className="hidden sm:inline">Spotlight</span></Link>
        </nav>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <div className="relative flex items-center">
            <Languages className="pointer-events-none absolute left-2.5 h-4 w-4 text-muted-foreground" />
            <select aria-label={t("language.label")} value={language} onChange={(event) => setLanguage(event.target.value as Language)} className="h-9 appearance-none rounded-lg border bg-card pl-8 pr-7 text-xs font-semibold outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15 sm:text-sm">
              {LANGUAGES.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-muted-foreground" />
          </div>
          <button className="hidden h-9 items-center gap-1.5 rounded-lg border px-3 text-sm font-medium text-muted-foreground transition hover:bg-muted sm:flex"><Settings className="h-4 w-4" />{t("header.access")}</button>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-foreground text-xs font-bold text-background">JD</span>
        </div>
      </div>
    </header>
  );
}

export function Page({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-[1440px] px-4 py-7 sm:px-6 sm:py-9 lg:px-8">{children}</main>
      <footer className="mx-auto max-w-[1440px] px-4 pb-7 pt-2 text-center text-[11px] text-muted-foreground sm:px-6 lg:px-8">{t("header.prototypeNote")}</footer>
    </div>
  );
}
