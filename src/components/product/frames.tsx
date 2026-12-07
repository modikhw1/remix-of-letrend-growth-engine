import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Telefonram. Innehållet fyller skärmen; bredden styrs utifrån. */
export const PhoneFrame = ({ children, className, label }: { children: ReactNode; className?: string; label?: string }) => (
  <div
    role="img"
    aria-label={label}
    className={cn("relative w-full max-w-[300px] rounded-[44px] bg-ink p-[9px] shadow-lift ring-1 ring-black/40", className)}
  >
    <div className="relative aspect-[9/19] overflow-hidden rounded-[36px] bg-background">
      <div aria-hidden className="absolute left-1/2 top-2.5 z-20 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-ink" />
      <div aria-hidden className="absolute inset-x-0 top-0 z-10 flex h-11 items-center justify-between px-6 text-[0.6875rem] font-semibold text-ink">
        <span>9:41</span>
        <span className="flex items-center gap-1">
          <span className="h-2 w-3.5 rounded-[3px] border border-ink/70">
            <span className="block h-full w-3/4 rounded-[1px] bg-ink/80" />
          </span>
        </span>
      </div>
      <div className="absolute inset-0 pt-11" aria-hidden={label ? true : undefined}>
        {children}
      </div>
      <div aria-hidden className="absolute bottom-1.5 left-1/2 z-20 h-1 w-24 -translate-x-1/2 rounded-full bg-ink/80" />
    </div>
  </div>
);

/** Webbläsarram för skrivbordsvyer. */
export const BrowserFrame = ({ children, className, url, label }: { children: ReactNode; className?: string; url: string; label?: string }) => (
  <div role="img" aria-label={label} className={cn("overflow-hidden rounded-[20px] border border-border bg-paper shadow-lift", className)}>
    <div className="flex items-center gap-3 border-b border-border bg-background/70 px-4 py-2.5">
      <div className="flex gap-1.5" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
      </div>
      <div className="mx-auto flex h-6 w-full max-w-xs items-center justify-center rounded-full bg-ink/[0.05] font-mono text-[0.625rem] text-ink-3">
        {url}
      </div>
      <div className="w-10" />
    </div>
    <div aria-hidden={label ? true : undefined}>{children}</div>
  </div>
);

/** Liten 9:16-ruta som står för ett klipp. Färgen kommer ur ett frö. */
const tones = [
  ["#3B2A1F", "#B27A42"],
  ["#22313A", "#6FA3A0"],
  ["#40231F", "#FF5A24"],
  ["#2D2A3A", "#B79AE0"],
  ["#2B3626", "#A9C46C"],
  ["#3A2F1A", "#FBC43F"],
];

export const ClipTile = ({ seed = 0, className, tag }: { seed?: number; className?: string; tag?: string }) => {
  const [a, b] = tones[seed % tones.length];
  return (
    <div
      className={cn("relative aspect-[9/16] overflow-hidden rounded-lg", className)}
      style={{ background: `linear-gradient(160deg, ${a} 10%, ${b} 130%)` }}
    >
      <div className="absolute inset-x-0 bottom-0 h-1/2" style={{ background: "linear-gradient(to top, rgba(0,0,0,.45), transparent)" }} />
      {/* två figurer vid en disk, som i scenen */}
      <svg viewBox="0 0 36 64" className="absolute inset-0 h-full w-full opacity-80" aria-hidden>
        <rect x="0" y="40" width="36" height="6" fill="rgba(255,255,255,.18)" />
        <circle cx="12" cy="27" r="4" fill="rgba(255,255,255,.55)" />
        <rect x="8" y="32" width="8" height="10" rx="2" fill="rgba(255,255,255,.4)" />
        <circle cx="25" cy="30" r="3.6" fill="rgba(255,255,255,.35)" />
        <rect x="21.5" y="34.5" width="7" height="16" rx="2" fill="rgba(255,255,255,.25)" />
      </svg>
      {tag && <span className="absolute left-1 top-1 rounded bg-black/45 px-1 font-mono text-[0.5rem] font-medium text-white">{tag}</span>}
    </div>
  );
};
