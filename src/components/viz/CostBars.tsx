import { cn } from "@/lib/utils";
import type { HomeContent } from "@/content/types";
import { useInView } from "./useInView";

type Cost = HomeContent["cost"];
type Part = { label: string; note: string; weight: number; yours?: boolean };

const shades = ["bg-ink", "bg-ink/80", "bg-ink/65", "bg-ink/50", "bg-ink/40", "bg-ink/30"];

const Bar = ({ label, parts, seen, tone }: { label: string; parts: Part[]; seen: boolean; tone: "agency" | "letrend" }) => {
  const total = parts.reduce((s, p) => s + p.weight, 0) || 1;
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <h3 className="t-card text-xl">{label}</h3>
      </div>
      <div className="flex h-14 w-full gap-[3px] overflow-hidden rounded-2xl">
        {parts.map((p, i) => (
          <div
            key={p.label}
            title={p.label}
            className={cn(
              "h-full origin-left transition-transform duration-700 ease-out",
              p.yours
                ? "border border-dashed border-sage/70 bg-sage/10 [background-image:repeating-linear-gradient(135deg,transparent_0_6px,hsl(var(--sage)/0.18)_6px_7px)]"
                : tone === "letrend"
                  ? ["bg-glow", "bg-glow/80", "bg-glow/65", "bg-glow/50"][Math.min(i, 3)]
                  : shades[Math.min(i, shades.length - 1)],
            )}
            style={{
              width: `${(p.weight / total) * 100}%`,
              transform: seen ? "scaleX(1)" : "scaleX(0)",
              transitionDelay: `${i * 90}ms`,
            }}
          />
        ))}
      </div>
      <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
        {parts.map((p, i) => (
          <li key={p.label} className="flex gap-2.5 text-sm">
            <span
              className={cn(
                "mt-1.5 h-2 w-2 shrink-0 rounded-sm",
                p.yours
                  ? "border border-dashed border-sage bg-sage/20"
                  : tone === "letrend"
                    ? ["bg-glow", "bg-glow/80", "bg-glow/65", "bg-glow/50"][Math.min(i, 3)]
                    : shades[Math.min(i, shades.length - 1)],
              )}
            />
            <span>
              <span className={cn("font-medium", p.yours && "text-sage")}>{p.label}</span>
              <span className="block text-[0.8125rem] leading-snug text-ink-3">{p.note}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

/** Två staplar: vad en byrå gör och tar betalt för, och samma arbete när ni filmar själva. */
const CostBars = ({ cost, className }: { cost: Cost; className?: string }) => {
  const [ref, seen] = useInView<HTMLDivElement>(0.2);
  return (
    <div ref={ref} className={cn("surface grid gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:gap-14", className)}>
      <Bar label={cost.agency.label} parts={cost.agency.parts} seen={seen} tone="agency" />
      <Bar label={cost.letrend.label} parts={cost.letrend.parts} seen={seen} tone="letrend" />
      <p className="text-xs text-ink-3 lg:col-span-2">{cost.footnote}</p>
    </div>
  );
};

export default CostBars;
