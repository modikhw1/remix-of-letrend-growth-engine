import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Landar på bordet när den kommer i bild. Bara för utskrifter och klistermärken. */
  pop?: boolean;
  /** Fördröjning i ms. */
  delay?: number;
  as?: ElementType;
  style?: CSSProperties;
}

/**
 * Innehåll står stilla som standard. Med `pop` landar elementet när det kommer i bild.
 * Utan JavaScript syns allt direkt (klassen .js sätts i index.html).
 */
const Reveal = ({ children, className, pop, delay = 0, as: Tag = "div", style }: RevealProps) => {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !pop) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [pop]);

  return (
    <Tag ref={ref} className={cn(pop && "pop", className)} style={pop ? { ...style, ["--reveal-delay" as string]: `${delay}ms` } : style}>
      {children}
    </Tag>
  );
};

export default Reveal;
