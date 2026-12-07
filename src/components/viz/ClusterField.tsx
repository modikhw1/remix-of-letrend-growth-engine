import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "./useInView";

interface ClusterFieldProps {
  labels: string[];
  legendHit: string;
  legendMiss: string;
  className?: string;
  /** Antal punkter. */
  count?: number;
}

// Klustrens mittpunkter i andelar av ytan.
const CENTERS: [number, number][] = [
  [0.2, 0.3],
  [0.5, 0.2],
  [0.8, 0.32],
  [0.3, 0.68],
  [0.62, 0.6],
  [0.86, 0.74],
  [0.12, 0.8],
  [0.47, 0.86],
];

const rng = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

/**
 * Klusterkartan: punkter som samlar sig i grupper när kartan kommer i bild.
 * Varje punkt står för ett läst klipp. Illustration, inte en export av data.
 */
const ClusterField = ({ labels, legendHit, legendMiss, className, count = 1400 }: ClusterFieldProps) => {
  const [boxRef, seen] = useInView<HTMLDivElement>(0.25);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const seenRef = useRef(seen);
  seenRef.current = seen;
  const k = Math.min(labels.length, CENTERS.length);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = boxRef.current;
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const r = rng(42);
    const gauss = () => (r() + r() + r() + r() - 2) / 2;
    const dots = Array.from({ length: count }, (_, i) => {
      const c = i % k;
      const spread = 0.045 + (c % 3) * 0.012;
      return {
        sx: r(),
        sy: r(),
        tx: CENTERS[c][0] + gauss() * spread * 1.5,
        ty: CENTERS[c][1] + gauss() * spread * 1.7,
        hit: r() > 0.42,
        size: 0.7 + r() * 1.3,
        ph: r() * Math.PI * 2,
        delay: r() * 0.5,
      };
    });

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = box.clientWidth;
      h = box.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let start = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(box);

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;
      if (seenRef.current && !start) start = now;
      const elapsed = start ? (now - start) / 1000 : 0;
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const p = reduce ? 1 : Math.min(1, Math.max(0, (elapsed - d.delay) / 2.2));
        const e = 1 - (1 - p) ** 3;
        const wob = reduce ? 0 : 0.004;
        const x = (d.sx + (d.tx - d.sx) * e + Math.sin(now / 1900 + d.ph) * wob) * w;
        const y = (d.sy + (d.ty - d.sy) * e + Math.cos(now / 2300 + d.ph) * wob) * h;
        ctx.globalAlpha = d.hit ? 0.35 + e * 0.6 : 0.16 + e * 0.12;
        ctx.fillStyle = d.hit ? "#FF5A24" : "#F6F2EC";
        ctx.beginPath();
        ctx.arc(x, y, d.size * (d.hit ? 1.15 : 0.9), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [boxRef, count, k]);

  return (
    <figure className={cn("relative", className)}>
      <div ref={boxRef} className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-white/10 bg-black/25 sm:aspect-[16/10]">
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
        {labels.slice(0, k).map((l, i) => (
          <span
            key={l}
            className="absolute -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.08em] text-paper/90 backdrop-blur-sm transition-opacity duration-700 sm:text-[0.6875rem]"
            style={{
              left: `${CENTERS[i][0] * 100}%`,
              top: `calc(${CENTERS[i][1] * 100}% + 9%)`,
              opacity: seen ? 1 : 0,
              transitionDelay: `${1.6 + i * 0.12}s`,
            }}
          >
            {l}
          </span>
        ))}
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-paper/55">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-glow" /> {legendHit}
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-paper/40" /> {legendMiss}
        </span>
      </figcaption>
    </figure>
  );
};

export default ClusterField;
