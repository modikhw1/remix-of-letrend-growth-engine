import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { StageController, StageMode, VenueId } from "./scene/engine";

interface SceneStageProps {
  venue: VenueId;
  beat: number;
  mode?: StageMode;
  /** Undertext i bild, som i ett klipp. */
  subtitle?: string;
  /** Liten etikett uppe till vänster. */
  label?: string;
  /** Etiketter som ritas över trådmodellen. */
  tags?: string[];
  /** Beskrivning för skärmläsare. */
  alt: string;
  className?: string;
}

const tagSpots = [
  { left: "8%", top: "20%" },
  { left: "54%", top: "30%" },
  { left: "10%", top: "56%" },
  { left: "50%", top: "66%" },
  { left: "22%", top: "80%" },
];

/**
 * 9:16-ruta med lågpoly-scenen. three.js laddas först när rutan närmar sig bild,
 * och renderingen pausas när den är utanför.
 */
const SceneStage = ({ venue, beat, mode = "render", subtitle, label, tags, alt, className }: SceneStageProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const ctrl = useRef<StageController | null>(null);
  const latest = useRef({ venue, beat, mode });
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  latest.current = { venue, beat, mode };

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;
    let cancelled = false;
    let visible = false;

    const start = async () => {
      if (ctrl.current || cancelled) return;
      try {
        const { createStage } = await import("./scene/engine");
        if (cancelled) return;
        ctrl.current = createStage(canvas, latest.current);
        ctrl.current.setRunning(visible && !document.hidden);
        setReady(true);
      } catch {
        setFailed(true);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) void start();
        ctrl.current?.setRunning(visible && !document.hidden);
      },
      { rootMargin: "200px" },
    );
    io.observe(box);
    const onVis = () => ctrl.current?.setRunning(visible && !document.hidden);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelled = true;
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      ctrl.current?.dispose();
      ctrl.current = null;
    };
  }, []);

  useEffect(() => {
    ctrl.current?.set({ venue, beat, mode });
  }, [venue, beat, mode, ready]);

  return (
    <div
      ref={boxRef}
      role="img"
      aria-label={alt}
      className={cn("relative aspect-[9/16] w-full overflow-hidden rounded-[22px] bg-espresso-2", className)}
    >
      <canvas ref={canvasRef} width={216} height={384} aria-hidden className={cn("pixelated h-full w-full transition-opacity duration-500", ready ? "opacity-100" : "opacity-0")} />
      {!ready && (
        <div aria-hidden className="absolute inset-0 flex items-end justify-center bg-gradient-to-b from-espresso-2 to-espresso p-6">
          {failed ? (
            <span className="mono-label text-paper/40">3D kunde inte visas här</span>
          ) : (
            <span className="pulse-dot h-2 w-2 rounded-full bg-glow" />
          )}
        </div>
      )}
      {label && (
        <span aria-hidden className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[0.625rem] font-medium uppercase tracking-[0.1em] text-white backdrop-blur-sm">
          {label}
        </span>
      )}
      {mode === "read" && tags && (
        <div aria-hidden className="absolute inset-0">
          {tags.slice(0, tagSpots.length).map((t, i) => (
            <span
              key={t}
              style={tagSpots[i]}
              className="absolute flex items-center gap-1.5 rounded-full border border-honey/40 bg-black/60 px-2 py-0.5 font-mono text-[0.625rem] text-honey backdrop-blur-sm"
            >
              <span className="h-1 w-1 rounded-full bg-honey" />
              {t}
            </span>
          ))}
        </div>
      )}
      {mode === "render" && subtitle && (
        <p
          aria-hidden
          key={subtitle}
          className="absolute inset-x-4 bottom-[16%] text-center font-sans text-[clamp(0.8rem,3.6cqw,1.05rem)] font-bold leading-tight text-white [text-shadow:0_1px_0_#000,0_0_6px_rgba(0,0,0,.9),1px_1px_0_#000,-1px_-1px_0_#000]"
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SceneStage;
