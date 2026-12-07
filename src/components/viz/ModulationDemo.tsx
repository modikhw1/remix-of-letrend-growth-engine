import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { HomeContent } from "@/content/types";
import SceneStage from "./SceneStage";
import type { VenueId } from "./scene/engine";

type Mode = "source" | "read" | "yours";

const BEAT_MS = 2800;

/**
 * Referensklipp → läsning → er version. Besökaren byter lokal och manus och ser samma
 * regi spelas om. Slagen går av sig själva tills någon trycker.
 */
const ModulationDemo = ({ content, className }: { content: HomeContent["modulation"]; className?: string }) => {
  const [mode, setMode] = useState<Mode>("yours");
  const [venue, setVenue] = useState<VenueId>("kafe");
  const [script, setScript] = useState(0);
  const [beat, setBeat] = useState(0);
  const [auto, setAuto] = useState(true);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const inView = useRef(false);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (inView.current = e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto) return;
    const id = window.setInterval(() => {
      if (inView.current && !document.hidden) setBeat((b) => (b + 1) % 4);
    }, BEAT_MS);
    return () => window.clearInterval(id);
  }, [auto]);

  const stageVenue: VenueId = mode === "yours" ? venue : "source";
  const venueInfo = content.venues.find((v) => v.id === venue) ?? content.venues[0];
  const subtitles = content.scripts[script]?.subtitles ?? [];
  const caption = mode === "yours" ? venueInfo.caption : content.source.caption;

  const modes: { id: Mode; label: string }[] = [
    { id: "source", label: content.modes.source },
    { id: "read", label: content.modes.read },
    { id: "yours", label: content.modes.yours },
  ];

  return (
    <div ref={boxRef} className={cn("grid items-center gap-8 lg:grid-cols-[1fr_minmax(0,340px)] lg:gap-14", className)}>
      {/* Reglage */}
      <div className="order-2 lg:order-1">
        <div role="tablist" aria-label="Läge" className="inline-flex rounded-full border border-white/15 bg-white/5 p-1">
          {modes.map((m, i) => (
            <button
              key={m.id}
              role="tab"
              type="button"
              aria-selected={mode === m.id}
              onClick={() => setMode(m.id)}
              className={cn(
                "flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium transition-colors sm:px-4",
                mode === m.id ? "bg-paper text-ink" : "text-paper/70 hover:text-paper",
              )}
            >
              <span className={cn("hidden font-mono text-[0.625rem] sm:inline", mode === m.id ? "text-ink-3" : "text-paper/40")}>0{i + 1}</span>
              {m.label}
            </button>
          ))}
        </div>

        <p className="mt-5 min-h-[3rem] max-w-md text-sm leading-relaxed text-paper/65">{caption}</p>

        <div className={cn("mt-6 grid gap-6 transition-opacity sm:grid-cols-2", mode !== "yours" && "pointer-events-none opacity-35")}>
          <fieldset>
            <legend className="mono-label mb-2.5 text-paper/45">{content.venueLabel}</legend>
            <div className="flex flex-wrap gap-2">
              {content.venues.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={venue === v.id}
                  tabIndex={mode === "yours" ? 0 : -1}
                  onClick={() => setVenue(v.id)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                    venue === v.id ? "border-glow bg-glow text-ink" : "border-white/15 text-paper/80 hover:border-white/40",
                  )}
                >
                  {v.label}
                </button>
              ))}
            </div>
            <p className="mt-2.5 text-xs text-paper/45">Rekvisita: {venueInfo.prop}</p>
          </fieldset>
          <fieldset>
            <legend className="mono-label mb-2.5 text-paper/45">{content.scriptLabel}</legend>
            <div className="flex flex-wrap gap-2">
              {content.scripts.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={script === i}
                  tabIndex={mode === "yours" ? 0 : -1}
                  onClick={() => setScript(i)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                    script === i ? "border-honey bg-honey text-ink" : "border-white/15 text-paper/80 hover:border-white/40",
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <ol className="mt-8 grid gap-1.5">
          {content.beats.map((b, i) => (
            <li key={b.label}>
              <button
                type="button"
                onClick={() => {
                  setAuto(false);
                  setBeat(i);
                }}
                aria-current={beat === i ? "step" : undefined}
                className={cn(
                  "group relative flex w-full items-start gap-4 overflow-hidden rounded-2xl border px-4 py-3 text-left transition-colors",
                  beat === i ? "border-white/20 bg-white/[0.07]" : "border-transparent hover:bg-white/[0.04]",
                )}
              >
                <span className={cn("mt-0.5 font-mono text-[0.6875rem]", beat === i ? "text-glow" : "text-paper/35")}>0{i + 1}</span>
                <span>
                  <span className={cn("block text-sm font-semibold", beat === i ? "text-paper" : "text-paper/60")}>{b.label}</span>
                  <span className={cn("mt-0.5 block text-sm leading-snug", beat === i ? "text-paper/70" : "text-paper/40")}>{b.body}</span>
                </span>
                {beat === i && auto && (
                  <span
                    key={`${i}-${mode}-${venue}`}
                    aria-hidden
                    className="absolute bottom-0 left-0 h-0.5 bg-glow"
                    style={{ animation: `beat-fill ${BEAT_MS}ms linear forwards` }}
                  />
                )}
              </button>
            </li>
          ))}
        </ol>
      </div>

      {/* Scenen */}
      <div className="order-1 mx-auto w-full max-w-[340px] lg:order-2">
        <div className="rounded-[30px] border border-white/10 bg-black/30 p-2 shadow-lift [container-type:inline-size]">
          <SceneStage
            venue={stageVenue}
            beat={beat}
            mode={mode === "read" ? "read" : "render"}
            subtitle={mode === "yours" ? subtitles[beat] : undefined}
            label={mode === "yours" ? venueInfo.label : mode === "read" ? content.modes.read : content.source.label}
            tags={content.readTags}
            alt={`${content.conceptTitle}. ${modes.find((m) => m.id === mode)?.label}: ${caption}`}
          />
        </div>
        <p className="mt-3 text-center text-xs text-paper/45">{content.labNote}</p>
      </div>
    </div>
  );
};

export default ModulationDemo;
