import { cn } from "@/lib/utils";
import type { EngineContent } from "@/content/types";
import { useInView } from "./useInView";

const CENTERS = [22, 37, 52, 67, 82];
const SIGMA = 8.5;
const CAUGHT = 11;

const bell = (c: number) => {
  const pts: string[] = [];
  for (let x = 0; x <= 100; x += 1) {
    const y = 20 - 17.5 * Math.exp(-((x - c) ** 2) / (2 * SIGMA ** 2));
    pts.push(`${x},${y.toFixed(2)}`);
  }
  return { line: `M${pts.join(" L")}`, area: `M0,20 L${pts.join(" L")} L100,20 Z` };
};

/**
 * Ett format som rör sig mellan marknader. Varje rad är ett land; kurvan är hur mycket
 * formatet syns där över tid. Illustration av mönstret, inte mätdata.
 */
const TrendLanes = ({ viz, dark, className }: { viz: EngineContent["viz"]; dark?: boolean; className?: string }) => {
  const [ref, seen] = useInView<HTMLDivElement>(0.3);
  const last = viz.markets.length - 1;

  return (
    <figure ref={ref} className={cn("rounded-[28px] border p-5 sm:p-8", dark ? "border-white/10 bg-white/[0.03]" : "border-border bg-paper", className)}>
      <figcaption className={cn("mb-6 text-sm font-medium", dark ? "text-paper/80" : "text-ink")}>{viz.title}</figcaption>

      <div className="relative">
        <div className="grid gap-1.5">
          {viz.markets.map((m, i) => {
            const { line, area } = bell(CENTERS[i] ?? 50);
            const home = i === last;
            return (
              <div key={m} className="grid grid-cols-[5.5rem_1fr] items-center gap-3 sm:grid-cols-[8rem_1fr]">
                <span className={cn("truncate text-xs sm:text-sm", home ? "font-semibold" : dark ? "text-paper/55" : "text-ink-2", home && (dark ? "text-paper" : "text-ink"))}>
                  {m}
                </span>
                <div className={cn("relative h-11 overflow-hidden rounded-lg sm:h-12", dark ? "bg-white/[0.04]" : "bg-ink/[0.035]")}>
                  <svg
                    viewBox="0 0 100 20"
                    preserveAspectRatio="none"
                    className="absolute inset-0 h-full w-full"
                    style={{
                      clipPath: seen ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
                      transition: `clip-path 1.6s cubic-bezier(.3,.6,.2,1) ${i * 0.18}s`,
                    }}
                    aria-hidden
                  >
                    <path d={area} fill={home ? "hsl(var(--glow) / 0.28)" : dark ? "rgba(255,255,255,0.10)" : "hsl(var(--foreground) / 0.10)"} />
                    <path
                      d={line}
                      fill="none"
                      stroke={home ? "hsl(var(--glow))" : dark ? "rgba(255,255,255,0.5)" : "hsl(var(--foreground) / 0.55)"}
                      strokeWidth={home ? 2 : 1.25}
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>

        {/* Markörer över alla rader */}
        <div className="pointer-events-none absolute inset-y-0 left-[calc(5.5rem+0.75rem)] right-0 sm:left-[calc(8rem+0.75rem)]" aria-hidden>
          <div
            className="absolute inset-y-0 border-l border-dashed border-glow transition-opacity duration-700"
            style={{ left: `${CAUGHT}%`, opacity: seen ? 1 : 0, transitionDelay: "0.9s" }}
          >
            <span className="absolute -top-1 left-1.5 whitespace-nowrap rounded-full bg-glow px-2 py-0.5 text-[0.625rem] font-semibold text-ink sm:text-xs">
              {viz.caughtLabel}
            </span>
          </div>
          <div
            className={cn("absolute inset-y-0 border-l border-dashed transition-opacity duration-700", dark ? "border-white/35" : "border-ink/35")}
            style={{ left: `${CENTERS[last]}%`, opacity: seen ? 1 : 0, transitionDelay: "1.7s" }}
          >
            <span
              className={cn(
                "absolute -bottom-1 right-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-[0.625rem] font-medium sm:text-xs",
                dark ? "bg-white/15 text-paper" : "bg-ink/10 text-ink",
              )}
            >
              {viz.lateLabel}
            </span>
          </div>
        </div>
      </div>

      <div className={cn("mt-4 flex items-center justify-between gap-4 pl-[calc(5.5rem+0.75rem)] text-[0.6875rem] sm:pl-[calc(8rem+0.75rem)]", dark ? "text-paper/40" : "text-ink-3")}>
        <span className="font-mono uppercase tracking-[0.12em]">{viz.axisLabel} →</span>
      </div>
      <p className={cn("mt-4 text-xs", dark ? "text-paper/40" : "text-ink-3")}>{viz.disclaimer}</p>
    </figure>
  );
};

export default TrendLanes;
