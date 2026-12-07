import { Link } from "react-router-dom";
import { site } from "@/content/site";
import logo from "@/assets/letrend-logo.svg";

const SiteFooter = () => (
  <footer className="on-dark bg-espresso text-paper">
    <div className="wrap py-16 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <Link to="/" className="inline-flex items-center" aria-label="LeTrend, till startsidan">
            <img src={logo} alt="" width={44} height={44} className="h-10 w-10 brightness-0 invert" />
            <span className="ml-1 font-display text-xl font-semibold tracking-[-0.03em]">LeTrend</span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/60">{site.footer.blurb}</p>
          <p className="mt-6 text-sm text-paper/60">{site.footer.location}</p>
          <a href={`mailto:${site.footer.email}`} className="mt-1 inline-block text-sm text-paper underline decoration-white/25 underline-offset-4 hover:decoration-glow">
            {site.footer.email}
          </a>
        </div>
        <nav className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4" aria-label="Sidfot">
          {site.footer.columns.map((col) => (
            <div key={col.title}>
              <p className="mono-label mb-4 text-paper/45">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.to + l.label}>
                    <Link to={l.to} className="text-sm text-paper/75 transition-colors hover:text-paper">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} LeTrend</span>
        <div className="flex gap-5">
          <Link to="/villkor" className="hover:text-paper">Användarvillkor</Link>
          <Link to="/integritetspolicy" className="hover:text-paper">Integritetspolicy</Link>
        </div>
      </div>
    </div>
  </footer>
);

export default SiteFooter;
