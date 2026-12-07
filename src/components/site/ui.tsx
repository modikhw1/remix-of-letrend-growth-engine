import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Cta, Heading } from "@/content/types";
import Reveal from "./Reveal";

// ─── Knappar ─────────────────────────────────────────────────────────────────

type Variant = "primary" | "glow" | "ghost" | "light" | "outline-light";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-espresso-2",
  glow: "bg-glow text-ink hover:brightness-105",
  ghost: "border border-ink/15 bg-transparent text-ink hover:border-ink/40 hover:bg-ink/[0.03]",
  light: "bg-paper text-ink hover:bg-white",
  "outline-light": "border border-white/20 text-paper hover:border-white/50 hover:bg-white/5",
};

interface ButtonLinkProps {
  cta: Cta;
  variant?: Variant;
  size?: "md" | "lg";
  arrow?: boolean;
  className?: string;
}

export const ButtonLink = ({ cta, variant = "primary", size = "md", arrow = true, className }: ButtonLinkProps) => (
  <Link
    to={cta.to}
    className={cn(
      "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 active:scale-[0.98]",
      size === "lg" ? "px-7 py-3.5 text-base" : "h-11 px-5 text-sm",
      variants[variant],
      className,
    )}
  >
    {cta.label}
    {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />}
  </Link>
);

export const TextLink = ({ cta, className, dark }: { cta: Cta; className?: string; dark?: boolean }) => (
  <Link
    to={cta.to}
    className={cn(
      "group inline-flex items-center gap-1.5 text-sm font-medium underline decoration-1 underline-offset-[5px] transition-colors",
      dark ? "text-paper decoration-white/30 hover:decoration-glow" : "text-ink decoration-ink/25 hover:decoration-glow",
      className,
    )}
  >
    {cta.label}
    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
  </Link>
);

// ─── Sektioner ───────────────────────────────────────────────────────────────

interface SectionProps {
  children: ReactNode;
  className?: string;
  /** Mörk espresso-bakgrund. */
  dark?: boolean;
  /** Ljus pappersyta i stället för linne. */
  paper?: boolean;
  id?: string;
  tight?: boolean;
}

export const Section = ({ children, className, dark, paper, id, tight }: SectionProps) => (
  <section
    id={id}
    className={cn(
      tight ? "py-14 sm:py-20" : "py-20 sm:py-28",
      dark && "on-dark bg-espresso text-paper",
      paper && "bg-paper",
      className,
    )}
  >
    <div className="wrap">{children}</div>
  </section>
);

interface SectionHeadProps {
  heading: Heading;
  className?: string;
  align?: "left" | "center";
  /** H2 som standard. */
  as?: "h2" | "h3";
  wide?: boolean;
  children?: ReactNode;
}

export const SectionHead = ({ heading, className, align = "left", as: Tag = "h2", wide, children }: SectionHeadProps) => (
  <Reveal className={cn("mb-10 sm:mb-14", align === "center" && "mx-auto text-center", wide ? "max-w-4xl" : "max-w-2xl", className)}>
    {heading.eyebrow && <p className="eyebrow mb-4">{heading.eyebrow}</p>}
    <Tag className="t-section text-[2rem] sm:text-5xl">{heading.title}</Tag>
    {heading.body && <p className="lede mt-5">{heading.body}</p>}
    {children}
  </Reveal>
);

// ─── Småsaker ────────────────────────────────────────────────────────────────

export const LaneBadge = ({ lane, label, className }: { lane: "som-det-ar" | "anpassa" | "bygg-om"; label: string; className?: string }) => (
  <span
    className={cn(
      "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[0.6875rem] font-medium",
      lane === "som-det-ar" && "bg-sage/15 text-sage",
      lane === "anpassa" && "bg-honey/25 text-[hsl(32_70%_28%)]",
      lane === "bygg-om" && "bg-glow/15 text-[hsl(14_80%_38%)]",
      className,
    )}
  >
    <span
      className={cn(
        "h-1.5 w-1.5 rounded-full",
        lane === "som-det-ar" && "bg-sage",
        lane === "anpassa" && "bg-honey",
        lane === "bygg-om" && "bg-glow",
      )}
    />
    {label}
  </span>
);

export const Check = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 16 16" className={cn("h-4 w-4 shrink-0", className)} aria-hidden>
    <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
