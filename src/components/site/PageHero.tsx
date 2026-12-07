import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Hero } from "@/content/types";
import { cn } from "@/lib/utils";
import { ButtonLink } from "./ui";

interface PageHeroProps {
  hero: Hero;
  /** Brödsmulor ovanför rubriken. */
  crumbs?: { name: string; to: string }[];
  /** Bild eller skärm till höger. */
  aside?: ReactNode;
  dark?: boolean;
  className?: string;
  children?: ReactNode;
}

/** Sidhuvud för undersidor: rubrik till vänster, bild till höger. */
const PageHero = ({ hero, crumbs, aside, dark, className, children }: PageHeroProps) => (
  <section className={cn("relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16", dark && "on-dark bg-espresso text-paper", className)}>
    <div className={cn("wrap grid items-center gap-12", aside && "lg:grid-cols-[1.05fr_0.95fr]")}>
      <div className={cn(!aside && "max-w-3xl")}>
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Brödsmulor" className={cn("mb-6 flex flex-wrap items-center gap-1.5 text-xs", dark ? "text-paper/50" : "text-ink-3")}>
            <Link to="/" className="hover:underline">LeTrend</Link>
            {crumbs.map((c, i) => (
              <span key={c.to} className="flex items-center gap-1.5">
                <span aria-hidden>/</span>
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className={dark ? "text-paper/80" : "text-ink-2"}>{c.name}</span>
                ) : (
                  <Link to={c.to} className="hover:underline">{c.name}</Link>
                )}
              </span>
            ))}
          </nav>
        )}
        <p className="eyebrow mb-5">{hero.eyebrow}</p>
        <h1 className="t-display text-[2.6rem] sm:text-6xl lg:text-[4.25rem]">{hero.title}</h1>
        <p className="lede mt-6 max-w-xl">{hero.lede}</p>
        {(hero.primary || hero.secondary) && (
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {hero.primary && <ButtonLink cta={hero.primary} variant={dark ? "glow" : "primary"} size="lg" />}
            {hero.secondary && <ButtonLink cta={hero.secondary} variant={dark ? "outline-light" : "ghost"} size="lg" arrow={false} />}
          </div>
        )}
        {children}
      </div>
      {aside && <div className="relative">{aside}</div>}
    </div>
  </section>
);

export default PageHero;
