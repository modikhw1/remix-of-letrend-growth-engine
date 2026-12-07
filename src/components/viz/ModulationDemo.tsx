import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { HomeContent } from "@/content/types";
import { clips } from "@/content/media";
import ClipFrame from "./ClipFrame";
import SceneStage from "./SceneStage";
import { useClipBeat } from "./useClipBeat";
import type { VenueId } from "./scene/engine";

const clip = clips.bar;
const spans = clip.beats.map((t, i) => (clip.beats[i + 1] ?? clip.duration) - t);

const Arrow = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 48 28" aria-hidden className={cn("h-6 w-10 text-honey", className)} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 17c9-10 22-12 37-5" />
    <path d="M33 5l8 7-10 5" />
  </svg>
);

/**
 * Ett riktigt klipp, det motorn läser ut ur det, och samma scen i en annan lokal.
 * Klippet håller takten: PS2-scenen byter slag när originalet klipper.
 */
const ModulationDemo = ({ content, className }: { content: HomeContent["modulation"]; className?: string }) => {
  const [venue, setVenue] = useState<VenueId>("kafe");
  const [script, setScript] = useState(0);
  const box = useRef<HTMLDivElement | null>(null);
  const video = useRef<HTMLVideoElement | null>(null);
  const read = useRef<HTMLVideoElement | null>(null);
  const yours = useRef<HTMLVideoElement | null>(null);
  const playhead = useRef<HTMLSpanElement | null>(null);
  const { beat, playing, seek, toggle } = useClipBeat(video, box, { beats: clip.beats, duration: clip.duration, followers: [read, yours], playhead });

  const venueInfo = content.venues.find((v) => v.id === venue) ?? content.venues[0];
  const subtitles = content.scripts[script]?.subtitles ?? [];
  const version = clip.versions[venue];

  return (
    <div ref={box} className={cn("grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,21rem)] lg:gap-14", className)}>
      <div>
        <ol className="grid grid-cols-3 items-start gap-2.5 sm:gap-6">
          <li className="[container-type:inline-size]">
            <div className="print tape relative [--tilt:-1.6deg]">
              <ClipFrame ref={video} self={false} src={clip.video} poster={clip.poster} alt={`${content.modes.source}: ${content.source.caption}`} />
            </div>
            <p className="mt-4 text-sm font-semibold text-paper">{content.modes.source}</p>
            <p className="hand mt-0.5 text-[1.25rem] text-honey">{content.notes.source}</p>
            <p className="mt-1 text-xs text-paper/55">{content.source.credit}</p>
          </li>
          <li className="relative [container-type:inline-size]">
            <Arrow className="absolute -left-[1.9rem] top-[38%] hidden sm:block" />
            <div className="border border-honey/50 p-1">
              <ClipFrame ref={read} self={false} src={clip.read} alt={`${content.modes.read}: ${content.readTags.join(", ")}`} tags={content.readTags} />
            </div>
            <p className="mt-4 text-sm font-semibold text-paper">{content.modes.read}</p>
            <p className="hand mt-0.5 text-[1.25rem] text-honey">{content.notes.read}</p>
            <Arrow className="absolute -right-[1.9rem] top-[38%] hidden sm:block" />
          </li>
          <li className="[container-type:inline-size]">
            <div className="print relative [--tilt:1.4deg]">
              {version ? (
                <ClipFrame key={venue} ref={yours} self={false} src={version.video} poster={version.poster} alt={`${content.modes.yours}, ${venueInfo.label}: ${venueInfo.caption}`}>
                  {subtitles[beat] && (
                    <p aria-hidden className="absolute inset-x-[6%] top-[9%] text-center text-[clamp(0.5rem,5.6cqw,1.05rem)] font-bold leading-tight text-white [text-shadow:0_1px_0_#000,0_0_6px_rgba(0,0,0,.9),1px_1px_0_#000,-1px_-1px_0_#000]">
                      {subtitles[beat]}
                    </p>
                  )}
                </ClipFrame>
              ) : (
                <SceneStage venue={venue} beat={beat} subtitle={subtitles[beat]} alt={`${content.modes.yours}, ${venueInfo.label}: ${venueInfo.caption}`} className="rounded-none" />
              )}
            </div>
            <p className="mt-4 text-sm font-semibold text-paper">{content.modes.yours}</p>
            <p className="hand mt-0.5 text-[1.25rem] text-honey">{content.notes.yours}</p>
          </li>
        </ol>

        {/* Tidslinjen: slagen i klippets egna proportioner */}
        <div className="mt-8">
          <div className="relative flex gap-1">
            {content.beats.map((b, i) => (
              <button
                key={b.label}
                type="button"
                onClick={() => seek(i)}
                aria-current={beat === i ? "step" : undefined}
                style={{ flexGrow: spans[i] }}
                className={cn(
                  "min-w-[4.25rem] basis-0 border-t-4 px-1 pb-1 pt-2 text-left text-xs font-semibold transition-colors sm:text-sm",
                  beat === i ? "border-glow text-paper" : "border-white/20 text-paper/50 hover:border-white/50 hover:text-paper/80",
                )}
              >
                {b.label}
                <span className="block text-[0.6875rem] font-normal tabular-nums text-paper/40">{spans[i].toFixed(1).replace(".", ",")} s</span>
              </button>
            ))}
            <span ref={playhead} aria-hidden className="pointer-events-none absolute left-0 top-0 h-1 w-0 bg-honey mix-blend-screen" />
          </div>
          <div className="mt-3 flex items-start justify-between gap-6">
            <p className="max-w-lg text-sm leading-relaxed text-paper/70">{content.beats[beat]?.body}</p>
            <button type="button" onClick={toggle} className="shrink-0 text-sm font-semibold text-paper underline decoration-white/30 underline-offset-4 hover:decoration-glow">
              {playing ? content.controls.pause : content.controls.play}
            </button>
          </div>
        </div>
      </div>

      {/* Det ni kan ändra */}
      <div className="lg:pt-2">
        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-paper">{content.venueLabel}</legend>
          <div className="flex flex-wrap gap-2">
            {content.venues.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={venue === v.id}
                onClick={() => setVenue(v.id)}
                className={cn(
                  "rounded-lg border-2 px-4 py-2 text-sm font-semibold transition-colors",
                  venue === v.id ? "border-glow bg-glow text-ink" : "border-white/20 text-paper/80 hover:border-white/50",
                )}
              >
                {v.label}
              </button>
            ))}
          </div>
          <p className="mt-3 min-h-[2.75rem] text-sm leading-relaxed text-paper/65">{venueInfo.caption}</p>
        </fieldset>

        <fieldset className="mt-7">
          <legend className="mb-3 text-sm font-semibold text-paper">{content.scriptLabel}</legend>
          <div className="grid gap-2">
            {content.scripts.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={script === i}
                onClick={() => setScript(i)}
                className={cn(
                  "rounded-lg border-2 px-4 py-2.5 text-left transition-colors",
                  script === i ? "border-honey bg-honey/10" : "border-white/20 hover:border-white/50",
                )}
              >
                <span className="block text-sm font-semibold text-paper">{s.label}</span>
                <span className="mt-0.5 block text-sm text-paper/60">{s.subtitles[0]}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <p className="mt-7 border-l-2 border-honey pl-4 text-sm leading-relaxed text-paper/70">{content.labNote}</p>
      </div>
    </div>
  );
};

export default ModulationDemo;
