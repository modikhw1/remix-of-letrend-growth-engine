import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Reveal from "./Reveal";

interface PrintProps {
  /** Lutning i grader. */
  tilt?: number;
  tape?: boolean;
  className?: string;
  children: ReactNode;
  delay?: number;
}

/** Utskrift på klippbordet: vit kant, hård skugga, lätt lutning. */
export const Print = ({ tilt = 0, tape, className, children, delay }: PrintProps) => (
  <Reveal pop delay={delay} className={cn("print relative", tape && "tape", className)} style={{ ["--tilt" as string]: `${tilt}deg` }}>
    {children}
  </Reveal>
);

interface PhotoProps extends Omit<PrintProps, "children"> {
  src: string;
  alt: string;
  /** Tailwind-klass för bildens proportioner, t.ex. "aspect-[4/5]". */
  ratio?: string;
  imgClassName?: string;
}

/** Foto som utskrift. */
export const Photo = ({ src, alt, ratio = "aspect-[4/5]", imgClassName, ...print }: PhotoProps) => (
  <Print {...print}>
    <img src={src} alt={alt} loading="lazy" decoding="async" className={cn("block w-full object-cover", ratio, imgClassName)} />
  </Print>
);

/** Frilagt motiv som klistermärke. */
export const Sticker = ({ src, alt, tilt = 0, className, delay }: { src: string; alt: string; tilt?: number; className?: string; delay?: number }) => (
  <Reveal pop delay={delay} className={cn("sticker", className)} style={{ ["--tilt" as string]: `${tilt}deg` }}>
    <img src={src} alt={alt} loading="lazy" decoding="async" className="block w-full" />
  </Reveal>
);

/** Handskriven anteckning. Dekor: säger aldrig något som inte också står i vanlig text. */
export const Note = ({ children, className, tilt = -3 }: { children: ReactNode; className?: string; tilt?: number }) => (
  <p className={cn("hand text-[1.5rem] text-glow", className)} style={{ transform: `rotate(${tilt}deg)` }}>
    {children}
  </p>
);
