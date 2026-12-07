import { CalendarDays, Check as CheckIcon, Clock, Play, Search, Sparkles, Users } from "lucide-react";
import { demo } from "@/content/demo";
import type { DemoConcept, MockId } from "@/content/types";
import { cn } from "@/lib/utils";
import { LaneBadge } from "@/components/site/ui";
import { BrowserFrame, ClipTile, PhoneFrame } from "./frames";

const concept = (id: string): DemoConcept => demo.concepts.find((c) => c.id === id) ?? demo.concepts[0];
const L = demo.labels;

const AppBar = ({ title }: { title: string }) => (
  <div className="flex items-center justify-between px-4 pb-2 pt-1">
    <div>
      <p className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ink-3">{demo.business.name}</p>
      <p className="font-display text-lg font-semibold leading-tight tracking-[-0.02em]">{title}</p>
    </div>
    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-[0.625rem] font-semibold text-paper">
      {demo.cm.name.slice(0, 1)}
    </div>
  </div>
);

const TabBar = ({ active }: { active: 0 | 1 | 2 }) => (
  <div className="absolute inset-x-0 bottom-0 flex items-center justify-around border-t border-border bg-paper/95 px-4 pb-5 pt-2 text-[0.5625rem] font-medium backdrop-blur">
    {[L.now, L.next, L.howItWent].map((t, i) => (
      <span key={t} className={cn("flex flex-col items-center gap-1", i === active ? "text-ink" : "text-ink-3")}>
        <span className={cn("h-1 w-5 rounded-full", i === active ? "bg-glow" : "bg-transparent")} />
        {t}
      </span>
    ))}
  </div>
);

// ─── Nu ──────────────────────────────────────────────────────────────────────

export const MockNu = () => {
  const slot = demo.plan.find((s) => s.status === "nu") ?? demo.plan[0];
  const c = concept(slot.conceptId);
  const alts = (slot.alternativeIds ?? []).map(concept);
  const next = demo.plan.find((s) => s.status === "kommande");
  return (
    <div className="relative h-full text-ink">
      <AppBar title={L.now} />
      <div className="space-y-2.5 px-3">
        <div className="rounded-2xl border border-border bg-paper p-3 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1 rounded-full bg-glow/15 px-2 py-0.5 text-[0.5625rem] font-semibold text-[hsl(14_80%_38%)]">
              <Clock className="h-2.5 w-2.5" /> {L.filmBy} {slot.day.split(" ")[0].toLowerCase()}
            </span>
            <LaneBadge lane={c.lane} label={demo.laneNames[c.lane]} className="text-[0.5625rem]" />
          </div>
          <div className="mt-2.5 flex gap-2.5">
            <ClipTile seed={2} className="w-14 shrink-0" />
            <div className="min-w-0">
              <p className="font-display text-[0.9375rem] font-semibold leading-tight tracking-[-0.01em]">{c.title}</p>
              <p className="mt-1 line-clamp-3 text-[0.6875rem] leading-snug text-ink-2">{c.premise}</p>
            </div>
          </div>
          <div className="mt-2.5 flex items-center gap-3 text-[0.625rem] text-ink-3">
            <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {c.people}</span>
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {c.minutes} min</span>
            <span className="truncate">{c.origin}</span>
          </div>
          <div className="mt-3 grid grid-cols-[1fr_auto] gap-1.5">
            <span className="flex h-8 items-center justify-center rounded-full bg-ink text-[0.6875rem] font-medium text-paper">{L.choose}</span>
            <span className="flex h-8 items-center justify-center rounded-full border border-ink/15 px-3 text-[0.6875rem] font-medium">{L.decline}</span>
          </div>
        </div>

        {alts.length > 0 && (
          <div>
            <p className="mb-1.5 px-1 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ink-3">{L.swap}</p>
            <div className="space-y-1.5">
              {alts.map((a, i) => (
                <div key={a.id} className="flex items-center gap-2 rounded-xl border border-border bg-paper/70 p-2">
                  <ClipTile seed={i + 3} className="w-7 shrink-0 rounded-md" />
                  <p className="min-w-0 flex-1 truncate text-[0.6875rem] font-medium">{a.title}</p>
                  <LaneBadge lane={a.lane} label={demo.laneNames[a.lane]} className="text-[0.5rem]" />
                </div>
              ))}
            </div>
          </div>
        )}

        {next && (
          <div className="flex items-center gap-2 rounded-xl bg-ink/[0.04] p-2 text-[0.625rem] text-ink-2">
            <CalendarDays className="h-3 w-3" />
            <span className="font-medium text-ink">{next.day}</span>
            <span className="truncate">{concept(next.conceptId).title}</span>
          </div>
        )}
      </div>
      <TabBar active={0} />
    </div>
  );
};

// ─── Koncept ─────────────────────────────────────────────────────────────────

export const MockKoncept = () => {
  const slot = demo.plan.find((s) => s.status === "nu") ?? demo.plan[0];
  const c = concept(slot.conceptId);
  return (
    <div className="relative h-full text-ink">
      <div className="px-4 pb-2 pt-1">
        <p className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ink-3">Koncept</p>
        <p className="font-display text-[1.0625rem] font-semibold leading-tight tracking-[-0.02em]">{c.title}</p>
      </div>
      <div className="mx-3 rounded-xl bg-ink p-2.5 text-paper">
        <p className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-paper/50">Varför det fungerar</p>
        <p className="mt-1 text-[0.6875rem] leading-snug">{c.why}</p>
      </div>
      <p className="mb-1 mt-3 px-4 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ink-3">{L.scenes}</p>
      <ol className="space-y-1.5 px-3 pb-24">
        {c.scenes.slice(0, 4).map((s, i) => (
          <li key={i} className="rounded-xl border border-border bg-paper p-2">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[0.625rem] font-semibold">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-ink text-[0.5rem] text-paper">{i + 1}</span>
                {s.role}
              </span>
              <span className="font-mono text-[0.5625rem] text-ink-3">{s.seconds} s</span>
            </div>
            <p className="mt-1 text-[0.625rem] leading-snug text-ink-2">{s.shows}</p>
            {s.line && <p className="mt-1 rounded-md bg-honey/20 px-1.5 py-1 text-[0.625rem] font-medium leading-snug">”{s.line}”</p>}
          </li>
        ))}
      </ol>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background to-transparent px-3 pb-6 pt-8">
        <span className="flex h-10 items-center justify-center gap-1.5 rounded-full bg-glow text-[0.75rem] font-semibold text-ink">
          <Play className="h-3 w-3 fill-current" /> {L.openTemplate}
        </span>
      </div>
    </div>
  );
};

// ─── Hur det gick ────────────────────────────────────────────────────────────

export const MockResultat = () => (
  <div className="relative h-full text-ink">
    <AppBar title={L.howItWent} />
    <div className="mx-3 flex items-center justify-between rounded-2xl bg-ink p-3 text-paper">
      <div>
        <p className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-paper/50">Den här veckan</p>
        <p className="font-display text-2xl font-semibold leading-none tracking-[-0.03em]">2 av 2</p>
      </div>
      <div className="flex gap-1">
        {[1, 1, 1, 0, 1, 1].map((d, i) => (
          <span key={i} className={cn("h-6 w-2 rounded-full", d ? "bg-glow" : "bg-white/15")} />
        ))}
      </div>
    </div>
    <ul className="mt-2.5 space-y-1.5 px-3 pb-20">
      {demo.results.slice(0, 5).map((r, i) => (
        <li key={r.title} className="flex items-center gap-2 rounded-xl border border-border bg-paper p-2">
          <ClipTile seed={i} className="w-8 shrink-0 rounded-md" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[0.6875rem] font-medium">{r.title}</p>
            <p className="text-[0.5625rem] text-ink-3">
              {r.day} ·{" "}
              <span className={r.fromPlan ? "text-sage" : "text-ink-3"}>{r.fromPlan ? L.fromPlan : L.own}</span>
            </p>
          </div>
          <div className="text-right">
            <p className="font-mono text-[0.6875rem] font-semibold">{r.views}</p>
            <p className="font-mono text-[0.5rem] text-ink-3">♥ {r.likes}</p>
          </div>
        </li>
      ))}
    </ul>
    <TabBar active={2} />
  </div>
);

// ─── Planen ──────────────────────────────────────────────────────────────────

export const MockPlan = ({ className }: { className?: string }) => (
  <div className={cn("rounded-[24px] border border-border bg-paper p-4 shadow-lift sm:p-5", className)} role="img" aria-label={`Planen för ${demo.business.name}: sex platser, ${demo.pace.toLowerCase()}`}>
    <div aria-hidden>
      <div className="flex items-end justify-between">
        <div>
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-ink-3">{demo.business.name} · Planen</p>
          <p className="font-display text-xl font-semibold tracking-[-0.02em]">December</p>
        </div>
        <span className="chip"><CalendarDays className="h-3 w-3" /> {demo.pace}</span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {demo.plan.map((s, i) => {
          const c = concept(s.conceptId);
          const now = s.status === "nu";
          const done = s.status === "gjord";
          return (
            <div
              key={s.day}
              className={cn(
                "relative rounded-2xl border p-2.5",
                now ? "border-ink bg-ink text-paper" : "border-border bg-background/60",
                done && "opacity-70",
              )}
            >
              <div className="flex items-center justify-between">
                <span className={cn("font-mono text-[0.5625rem] uppercase tracking-[0.1em]", now ? "text-paper/60" : "text-ink-3")}>{s.day}</span>
                {done && <CheckIcon className="h-3 w-3 text-sage" />}
                {now && <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-glow" />}
              </div>
              <div className="mt-2 flex gap-2">
                <ClipTile seed={i} className="w-7 shrink-0 rounded-md" />
                <p className="line-clamp-3 text-[0.6875rem] font-medium leading-snug">{c.title}</p>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className={cn("text-[0.5625rem] font-medium", now ? "text-glow" : "text-ink-3")}>
                  {now ? L.now : done ? L.done : L.next}
                </span>
                {s.alternativeIds && <span className={cn("text-[0.5625rem]", now ? "text-paper/60" : "text-ink-3")}>+{s.alternativeIds.length}</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

// ─── Biblioteket (content managerns studio) ──────────────────────────────────

export const MockBibliotek = ({ className, rows = 6 }: { className?: string; rows?: number }) => (
  <BrowserFrame url="studio.letrend.se/klipp" className={className} label="Content managerns studio: klippbiblioteket med passform per kund">
    <div className="p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-display text-lg font-semibold tracking-[-0.02em]">{L.library}</p>
        <span className="chip">Passform: {demo.business.name}</span>
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-full border border-border bg-background/60 px-3.5 py-2">
        <Search className="h-3.5 w-3.5 text-ink-3" />
        <span className="truncate text-xs text-ink-2">{L.askPlaceholder}</span>
        <span className="ml-auto flex items-center gap-1 rounded-full bg-ink px-2 py-0.5 text-[0.625rem] font-medium text-paper">
          <Sparkles className="h-2.5 w-2.5" /> {L.ask}
        </span>
      </div>
      <div className="mt-3 divide-y divide-border">
        {demo.library.slice(0, rows).map((clip, i) => (
          <div key={clip.title} className="flex items-center gap-3 py-2">
            <ClipTile seed={i + 1} className="w-7 shrink-0 rounded-md" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium">{clip.title}</p>
              <p className="truncate font-mono text-[0.625rem] text-ink-3">
                {clip.market} · {clip.format} · {clip.age}
              </p>
            </div>
            <div className="hidden items-center gap-1 md:flex">
              {clip.requires.slice(0, 2).map((r) => (
                <span key={r} className="rounded-full bg-ink/[0.05] px-2 py-0.5 text-[0.625rem] text-ink-2">{r}</span>
              ))}
            </div>
            <LaneBadge lane={clip.lane} label={demo.laneNames[clip.lane]} />
            {i === 0 && <span className="hidden rounded-full bg-glow px-2.5 py-1 text-[0.625rem] font-semibold text-ink sm:inline">{L.makeConcept}</span>}
          </div>
        ))}
      </div>
    </div>
  </BrowserFrame>
);

// ─── Väljare ─────────────────────────────────────────────────────────────────

const phoneLabels: Record<Exclude<MockId, "plan" | "bibliotek">, string> = {
  nu: `LeTrend i mobilen: vad ${demo.business.name} ska filma nu`,
  koncept: "LeTrend i mobilen: ett koncept scen för scen",
  resultat: "LeTrend i mobilen: hur det gick med publicerade klipp",
};

/** Rätt skärm i rätt ram. */
const ProductMock = ({ id, className }: { id: MockId; className?: string }) => {
  if (id === "plan") return <MockPlan className={className} />;
  if (id === "bibliotek") return <MockBibliotek className={className} />;
  return (
    <PhoneFrame className={className} label={phoneLabels[id]}>
      {id === "nu" && <MockNu />}
      {id === "koncept" && <MockKoncept />}
      {id === "resultat" && <MockResultat />}
    </PhoneFrame>
  );
};

export const SampleNote = ({ className }: { className?: string }) => (
  <p className={cn("mono-label text-ink-3", className)}>{L.sampleData}</p>
);

export default ProductMock;
