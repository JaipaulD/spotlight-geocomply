import { Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronDown, FlaskConical, Languages } from "lucide-react";
import geoComplyLogo from "@/assets/geocomply-logo.png.asset.json";
import { LANGUAGES, useI18n, type Language } from "@/lib/i18n";
import { useSpotlightI18n } from "@/lib/spotlight-i18n";

export function SpotlightHeader({ applicant = false }: { applicant?: boolean }) {
  const { st } = useSpotlightI18n();
  const { language, setLanguage, t } = useI18n();
  return (
    <header className="border-b border-geo-line bg-card text-geo-ink">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <Link to={applicant ? "/spotlight" : "/"} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-geo-line text-geo-muted transition hover:bg-geo-canvas hover:text-geo-blue" aria-label={applicant ? st("nav.reviewer") : "G’intern dashboard"}>
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div className="min-w-0">
            <Link to="/spotlight" className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <img src={geoComplyLogo.url} alt="GeoComply" className="h-6 w-auto sm:h-7" />
              <span aria-hidden="true" className="hidden h-6 w-px bg-geo-line sm:block" />
              <span className="font-display text-lg font-semibold tracking-tight">G’intern <span className="text-geo-blue">Spotlight</span></span>
            </Link>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-geo-muted">Recruitment · Interactive prototype</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 text-xs text-geo-muted md:flex"><FlaskConical className="h-3.5 w-3.5" />Fictional demo</span>
          <div className="relative flex items-center"><Languages className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-geo-muted" /><select aria-label={t("language.label")} value={language} onChange={(event) => setLanguage(event.target.value as Language)} className="h-9 appearance-none rounded-lg border border-geo-line bg-card pl-8 pr-7 text-xs font-semibold text-geo-ink outline-none focus:border-geo-blue">{LANGUAGES.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}</select><ChevronDown className="pointer-events-none absolute right-2 h-3 w-3 text-geo-muted" /></div>
          <Link to={applicant ? "/spotlight" : "/spotlight/pick"} className="rounded-lg bg-geo-blue px-3.5 py-2 text-xs font-semibold text-geo-on-dark transition hover:bg-geo-blue-dark">
            {applicant ? st("nav.reviewer") : st("nav.applicant")}
          </Link>
        </div>
      </div>
    </header>
  );
}
