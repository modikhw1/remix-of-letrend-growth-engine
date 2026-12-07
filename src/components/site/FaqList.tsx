import { Plus } from "lucide-react";
import type { Faq } from "@/content/types";
import { cn } from "@/lib/utils";

/** Frågor som <details>: fungerar utan JavaScript och läses av sökmotorer. */
const FaqList = ({ items, className, dark }: { items: Faq[]; className?: string; dark?: boolean }) => (
  <div className={cn("divide-y", dark ? "divide-white/10 border-y border-white/10" : "divide-border border-y border-border", className)}>
    {items.map((f) => (
      <details key={f.q} className="group">
        <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
          <span className="t-card text-lg sm:text-xl">{f.q}</span>
          <span
            className={cn(
              "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 group-open:rotate-45",
              dark ? "border-white/20" : "border-ink/15",
            )}
          >
            <Plus className="h-4 w-4" aria-hidden />
          </span>
        </summary>
        <p className={cn("max-w-2xl pb-6 pr-10 leading-relaxed", dark ? "text-paper/70" : "text-ink-2")}>{f.a}</p>
      </details>
    ))}
  </div>
);

export default FaqList;
