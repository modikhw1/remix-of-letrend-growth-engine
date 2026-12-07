import { forwardRef, useEffect, useImperativeHandle, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { prefersReducedMotion } from "./motion";

interface ClipFrameProps {
  src: string;
  poster?: string;
  /** Beskrivning för skärmläsare. */
  alt: string;
  /** Etiketter som ritas över bilden, t.ex. det som lästs ut ur klippet. */
  tags?: string[];
  /** Spelar själv när rutan är i bild. Stäng av när någon annan styr videon. */
  self?: boolean;
  className?: string;
  children?: ReactNode;
}

const tagSpots = [
  { left: "6%", top: "14%" },
  { left: "48%", top: "27%" },
  { left: "8%", top: "52%" },
  { left: "44%", top: "68%" },
  { left: "14%", top: "84%" },
];

/** 9:16-ruta med ett riktigt klipp. Alltid utan ljud, laddas först när den behövs. */
const ClipFrame = forwardRef<HTMLVideoElement, ClipFrameProps>(({ src, poster, alt, tags, self = true, className, children }, ref) => {
  const inner = useRef<HTMLVideoElement | null>(null);
  useImperativeHandle(ref, () => inner.current as HTMLVideoElement);

  useEffect(() => {
    const v = inner.current;
    if (!v || !self) return;
    v.muted = true;
    if (prefersReducedMotion()) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) void v.play().catch(() => undefined);
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [self]);

  return (
    <div role="img" aria-label={alt} className={cn("relative aspect-[9/16] w-full overflow-hidden bg-espresso-2", className)}>
      <video ref={inner} src={src} poster={poster} muted loop playsInline preload="none" aria-hidden tabIndex={-1} className="h-full w-full object-cover" />
      {tags && (
        <div aria-hidden className="absolute inset-0">
          {tags.slice(0, tagSpots.length).map((t, i) => (
            <span key={t} style={tagSpots[i]} className="absolute bg-honey px-1.5 py-0.5 text-[clamp(0.5rem,4.4cqw,0.75rem)] font-semibold leading-tight text-ink">
              {t}
            </span>
          ))}
        </div>
      )}
      {children}
    </div>
  );
});
ClipFrame.displayName = "ClipFrame";

export default ClipFrame;
