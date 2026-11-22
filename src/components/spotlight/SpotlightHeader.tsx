import { Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronDown, CircleDot, FlaskConical, Languages } from "lucide-react";
import { LANGUAGES, useI18n, type Language } from "@/lib/i18n";
import { useSpotlightI18n } from "@/lib/spotlight-i18n";

export function SpotlightHeader({ applicant = false }: { applicant?: boolean }) {
  const { st } = useSpotlightI18n();
  const { language, setLanguage, t } = useI18n();
  return (
    <header className="border-b border-geo-on-dark/10 bg-geo-midnight text-geo-on-dark">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <div className="flex items-center gap-4">
          <Link to={applicant ? "/spotlight" : "/"} className="flex h-10 w-10 items-center justify-center rounded-xl border border-geo-on-dark/15 text-geo-on-dark transition hover:bg-geo-on-dark/10" aria-label={applicant ? st("nav.reviewer") : "G’intern dashboard"}>
            {applicant ? <ArrowLeft className="h-4 w-4" /> : <CircleDot className="h-5 w-5" />}
          </Link>
          <div>
            <Link to="/spotlight" className="flex items-center gap-2.5">
              <span className="font-display text-xl font-semibold tracking-tight">G’intern <span className="text-geo-orange-soft">Spotlight</span></span>
              <span className="hidden rounded-full border border-geo-on-dark/15 px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.16em] text-geo-on-dark/85 sm:inline">GeoComply</span>
            </Link>
            <p className="mt-0.5 text-xs uppercase tracking-[0.16em] text-geo-on-dark/75">Recruitment · Interactive prototype</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 text-xs text-geo-on-dark/75 md:flex"><FlaskConical className="h-3.5 w-3.5" />Fictional demo</span>
          <div className="relative flex items-center"><Languages className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-geo-on-dark/80" /><select aria-label={t("language.label")} value={language} onChange={(event) => setLanguage(event.target.value as Language)} className="h-9 appearance-none rounded-lg border border-geo-on-dark/15 bg-geo-midnight pl-8 pr-7 text-xs font-semibold text-geo-on-dark outline-none focus:border-geo-orange">{LANGUAGES.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}</select><ChevronDown className="pointer-events-none absolute right-2 h-3 w-3 text-geo-on-dark/80" /></div>
          <Link to={applicant ? "/spotlight" : "/spotlight/pick"} className="rounded-lg bg-geo-on-dark px-3.5 py-2 text-xs font-semibold text-geo-midnight transition hover:bg-geo-canvas">
            {applicant ? st("nav.reviewer") : st("nav.applicant")}
          </Link>
        </div>
      </div>
    </header>
  );
}
