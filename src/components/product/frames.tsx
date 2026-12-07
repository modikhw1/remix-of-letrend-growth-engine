import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { ImageId } from "@/content/types";
import { images } from "@/content/media";

/**
 * Telefonram. Skärmen ritas alltid 390 px bred och skalas till ramens bredd (.fit-390),
 * så att text och mått ser ut som i en riktig app oavsett hur stor ramen är på sidan.
 */
export const PhoneFrame = ({ children, className, label, dark }: { children: ReactNode; className?: string; label?: string; dark?: boolean }) => (
  <div role="img" aria-label={label} className={cn("relative w-full max-w-[320px] rounded-[13%/6%] bg-ink p-[2.6%] shadow-lift", className)}>
    <div className={cn("relative aspect-[390/844] overflow-hidden rounded-[11%/5.2%] [container-type:inline-size]", dark ? "bg-black" : "bg-background")}>
      <div aria-hidden className={cn("fit-390 absolute left-0 top-0 h-[844px] w-[390px] origin-top-left", dark ? "text-white" : "text-ink")}>
        <div className="absolute inset-x-0 top-0 z-30 flex h-[50px] items-center justify-between px-8 text-[15px] font-semibold">
          <span>9:41</span>
          <span className="absolute left-1/2 top-[11px] h-[30px] w-[108px] -translate-x-1/2 rounded-full bg-black" />
          <span className="h-[12px] w-[25px] rounded-[4px] border-[1.5px] border-current p-[1.5px] opacity-80">
            <span className="block h-full w-3/4 rounded-[1.5px] bg-current" />
          </span>
        </div>
        <div className="absolute inset-0 pt-[50px]">{children}</div>
        <div className={cn("absolute bottom-2 left-1/2 z-30 h-[5px] w-[134px] -translate-x-1/2 rounded-full", dark ? "bg-white/80" : "bg-ink/80")} />
      </div>
    </div>
  </div>
);

/** Webbläsarram för skrivbordsvyer. */
export const BrowserFrame = ({ children, className, url, label }: { children: ReactNode; className?: string; url: string; label?: string }) => (
  <div role="img" aria-label={label} className={cn("overflow-hidden rounded-xl border border-ink/15 bg-paper shadow-lift", className)}>
    <div className="flex items-center gap-3 border-b border-border bg-background px-4 py-2.5">
      <div className="flex gap-1.5" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
      </div>
      <div className="mx-auto flex h-6 w-full max-w-xs items-center justify-center rounded-md bg-ink/[0.05] text-[0.6875rem] text-ink-3">{url}</div>
      <div className="w-10" />
    </div>
    <div aria-hidden={label ? true : undefined}>{children}</div>
  </div>
);

/** Bild ur registret, beskuren till sin ruta. Lågpoly-renderingar visas med hårda pixlar. */
export const Thumb = ({ id, className }: { id: ImageId; className?: string }) => (
  <img
    src={images[id]}
    alt=""
    loading="lazy"
    decoding="async"
    className={cn("block bg-ink/10 object-cover", id.startsWith("render") && "pixelated", className)}
  />
);
