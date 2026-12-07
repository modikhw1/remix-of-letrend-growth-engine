import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { prefersReducedMotion } from "./motion";

interface Options {
  /** Starttid i sekunder för varje slag. */
  beats: readonly number[];
  duration: number;
  /** Fler videor som ska gå i takt med den första. */
  followers?: RefObject<HTMLVideoElement | null>[];
  /** Element vars bredd följer uppspelningen (0–100 %). */
  playhead?: RefObject<HTMLElement | null>;
}

/**
 * Låter ett riktigt klipp driva resten: vilket slag som visas, en följarvideo och ett spelhuvud.
 * Klippet spelar bara när det är i bild, och aldrig av sig självt om besökaren bett om mindre rörelse.
 */
export const useClipBeat = (video: RefObject<HTMLVideoElement | null>, box: RefObject<HTMLElement | null>, { beats, duration, followers, playhead }: Options) => {
  const others = useRef(followers ?? []);
  others.current = followers ?? [];
  const [beat, setBeat] = useState(0);
  const [playing, setPlaying] = useState(false);
  const wanted = useRef(true);
  const visible = useRef(false);

  const sync = useCallback(() => {
    const v = video.current;
    if (!v) return;
    const run = wanted.current && visible.current && !document.hidden;
    for (const el of [v, ...others.current.map((f) => f.current)]) {
      if (!el) continue;
      el.muted = true;
      if (run) void el.play().catch(() => undefined);
      else el.pause();
    }
    setPlaying(run);
  }, [video]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    wanted.current = !prefersReducedMotion();
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
        sync();
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [box, sync]);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const v = video.current;
      if (!v) return;
      const t = v.currentTime;
      let b = 0;
      for (let i = 0; i < beats.length; i++) if (t >= beats[i]) b = i;
      setBeat((cur) => (cur === b ? cur : b));
      for (const o of others.current) {
        const f = o.current;
        if (!f) continue;
        if (Math.abs(f.currentTime - t) > 0.12) f.currentTime = t;
        if (f.paused !== v.paused) {
          if (v.paused) f.pause();
          else void f.play().catch(() => undefined);
        }
      }
      if (playhead?.current) playhead.current.style.width = `${Math.min(100, (t / duration) * 100)}%`;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [video, playhead, beats, duration]);

  const seek = useCallback(
    (i: number) => {
      const t = beats[i] + 0.02;
      if (video.current) video.current.currentTime = t;
      for (const o of others.current) if (o.current) o.current.currentTime = t;
      setBeat(i);
    },
    [video, beats],
  );

  const toggle = useCallback(() => {
    wanted.current = !wanted.current;
    sync();
  }, [sync]);

  return { beat, playing, seek, toggle };
};
