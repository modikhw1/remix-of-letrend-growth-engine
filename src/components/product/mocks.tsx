import { CalendarDays, Check as CheckIcon, ChevronLeft, Heart, Search, X } from "lucide-react";
import { demo } from "@/content/demo";
import type { DemoConcept, MockId } from "@/content/types";
import { cn } from "@/lib/utils";
import { LaneBadge } from "@/components/site/ui";
import { BrowserFrame, PhoneFrame, Thumb } from "./frames";

const concept = (id: string): DemoConcept => demo.concepts.find((c) => c.id === id) ?? demo.concepts[0];
const L = demo.labels;
const isRender = (c: DemoConcept) => c.image.startsWith("render");

// Telefonskärmarna ritas i en fast yta på 390 × 794 px (under statusraden). Måtten är i px.

const TabBar = ({ active }: { active: 0 | 1 | 2 }) => (
  <div className="absolute inset-x-0 bottom-0 flex h-[84px] items-start justify-around border-t border-ink/10 bg-paper px-6 pt-3 text-[12px] font-semibold">
    {[L.now, L.plan, L.howItWent].map((t, i) => (
      <span key={t} className={cn("flex flex-col items-center gap-1.5", i === active ? "text-ink" : "text-ink-3")}>
        <span className={cn("h-[3px] w-7 rounded-full", i === active ? "bg-glow" : "bg-transparent")} />
        {t}
      </span>
    ))}
  </div>
);

const Header = ({ title }: { title: string }) => (
  <div className="flex items-end justify-between px-5 pb-3 pt-2">
    <div>
      <p className="text-[13px] font-medium text-ink-3">
        {demo.business.name} · {demo.business.city}
      </p>
      <p className="font-display text-[30px] font-semibold leading-none tracking-[-0.02em]">{title}</p>
    </div>
    <span className="rounded-md bg-ink/[0.06] px-2.5 py-1 text-[12px] font-semibold text-ink-2">{demo.pace}</span>
  </div>
);

// ─── Nu ──────────────────────────────────────────────────────────────────────

export const MockNu = () => {
  const slot = demo.plan.find((s) => s.status === "nu") ?? demo.plan[0];
  const c = concept(slot.conceptId);
  const alts = (slot.alternativeIds ?? []).map(concept);
  const next = demo.plan.find((s) => s.status === "kommande");
  return (
    <div className="relative h-full">
      <Header title={L.now} />
      <div className="px-5">
        <div className="relative h-[310px] overflow-hidden rounded-2xl bg-ink">
          <Thumb id={c.image} className="h-full w-full object-[50%_30%]" />
          <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/85 to-transparent" />
          <div className="absolute inset-x-3 top-3 flex items-start justify-between">
            {isRender(c) && <span className="bg-paper px-2 py-1 text-[12px] font-semibold text-ink">{L.preview}</span>}
            <LaneBadge lane={c.lane} label={demo.laneNames[c.lane]} className="ml-auto bg-paper px-2.5 py-1 text-[12px]" solid />
          </div>
          <div className="absolute inset-x-4 bottom-4 text-white">
            <p className="font-display text-[25px] font-semibold leading-[1.05] tracking-[-0.015em]">{c.title}</p>
            <p className="mt-1.5 line-clamp-2 text-[14px] leading-snug text-white/80">{c.premise}</p>
          </div>
        </div>

        <p className="mt-3 flex items-center gap-2 text-[13px] text-ink-2">
          <span className="h-2 w-2 rounded-full bg-glow" />
          <span className="font-semibold text-ink">
            {L.filmBy} {next?.day.toLowerCase() ?? slot.day.toLowerCase()}
          </span>
          <span>·</span>
          {c.people} {L.people}
          <span>·</span>
          {c.minutes} {L.minutes}
        </p>

        <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
          <span className="flex h-[50px] items-center justify-center rounded-xl bg-ink text-[16px] font-semibold text-paper">{L.openConcept}</span>
          <span className="flex h-[50px] items-center justify-center rounded-xl border-2 border-ink/15 px-5 text-[16px] font-semibold">{L.decline}</span>
        </div>

        {alts.length > 0 && (
          <div className="mt-5">
            <p className="mb-2 text-[13px] font-semibold text-ink-3">{L.swap}</p>
            <div className="space-y-2">
              {alts.map((a) => (
                <div key={a.id} className="flex items-center gap-3 rounded-xl bg-paper p-2 pr-3">
                  <Thumb id={a.image} className="h-[60px] w-[45px] shrink-0 rounded-md" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-semibold">{a.title}</p>
                    <p className="text-[12px] text-ink-3">
                      {a.people} {L.people} · {a.minutes} {L.minutes}
                    </p>
                  </div>
                  <LaneBadge lane={a.lane} label={demo.laneNames[a.lane]} className="text-[11px]" />
                </div>
              ))}
            </div>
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
    <div className="relative h-full">
      <div className="flex items-center gap-1 px-3 pb-1 pt-1 text-[14px] font-semibold text-ink-2">
        <ChevronLeft className="h-5 w-5" /> {L.now}
      </div>
      <p className="px-5 font-display text-[26px] font-semibold leading-[1.05] tracking-[-0.02em]">{c.title}</p>

      <div className="mt-3 grid grid-cols-2 gap-2 px-5">
        {c.reference && (
          <div className="relative">
            <Thumb id={c.reference} className="h-[196px] w-full rounded-xl" />
            <span className="absolute left-2 top-2 bg-paper px-1.5 py-0.5 text-[11px] font-semibold">{L.reference}</span>
          </div>
        )}
        <div className={cn("relative", !c.reference && "col-span-2")}>
          <Thumb id={c.image} className="h-[196px] w-full rounded-xl" />
          <span className="absolute left-2 top-2 bg-glow px-1.5 py-0.5 text-[11px] font-semibold">{L.yourVersion}</span>
        </div>
      </div>

      <div className="mx-5 mt-3 rounded-xl bg-ink p-3.5 text-paper">
        <p className="text-[12px] font-semibold text-honey">{L.why}</p>
        <p className="mt-1 text-[14px] leading-snug">{c.why}</p>
      </div>

      <p className="mb-1.5 mt-4 px-5 text-[13px] font-semibold text-ink-3">
        {L.scenes} · {c.scenes.reduce((n, s) => n + s.seconds, 0)} s
      </p>
      <ol className="space-y-1.5 px-5">
        {c.scenes.slice(0, 4).map((s, i) => (
          <li key={i} className="flex gap-3 rounded-xl bg-paper p-2">
            {s.image && <Thumb id={s.image} className="h-[56px] w-[42px] shrink-0 rounded-md" />}
            <div className="min-w-0 flex-1">
              <p className="flex items-baseline justify-between text-[14px] font-semibold">
                <span>
                  {i + 1}. {s.role}
                </span>
                <span className="text-[12px] font-medium tabular-nums text-ink-3">{s.seconds} s</span>
              </p>
              <p className="text-[13px] leading-snug text-ink-2">{s.shows}</p>
              {s.line && <p className="mt-1 inline-block bg-honey/40 px-1.5 text-[13px] font-semibold leading-snug">”{s.line}”</p>}
            </div>
          </li>
        ))}
      </ol>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background from-60% to-transparent px-5 pb-8 pt-10">
        <span className="flex h-[54px] items-center justify-center rounded-xl border-2 border-ink bg-glow text-[17px] font-semibold text-ink shadow-[3px_3px_0_0_hsl(var(--foreground))]">
          {L.openTemplate}
        </span>
      </div>
    </div>
  );
};

// ─── Inspelning: klippmallen ─────────────────────────────────────────────────

export const MockInspelning = () => {
  const c = concept(demo.recording.conceptId);
  const at = demo.recording.scene;
  const scene = c.scenes[at];
  const total = c.scenes.reduce((n, s) => n + s.seconds, 0);
  return (
    <div className="relative -mt-[50px] h-[844px] bg-black text-white">
      {/* Det kameran ser */}
      {c.reference && <Thumb id={c.reference} className="absolute inset-0 h-full w-full origin-bottom scale-[1.45]" />}
      <div className="absolute inset-x-0 top-0 h-[190px] bg-gradient-to-b from-black/75 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[380px] bg-gradient-to-t from-black/90 via-black/55 to-transparent" />

      {/* Scenerna i klippets proportioner */}
      <div className="absolute inset-x-5 top-[62px] flex gap-1">
        {c.scenes.map((s, i) => (
          <span key={i} style={{ flexGrow: s.seconds }} className="h-[5px] basis-0 overflow-hidden rounded-full bg-white/30">
            <span className={cn("block h-full bg-glow", i < at ? "w-full" : i === at ? "w-2/5" : "w-0")} />
          </span>
        ))}
      </div>
      <div className="absolute inset-x-5 top-[80px] flex items-center justify-between">
        <p className="text-[15px] font-semibold">
          {L.scenes.replace(/er$/, "")} {at + 1} {L.sceneOf} {c.scenes.length} · {scene.role}
        </p>
        <X className="h-6 w-6" />
      </div>

      {/* Förlagan: så här ska bilden se ut */}
      {scene.image && (
        <div className="absolute right-5 top-[124px] w-[104px] rotate-2 bg-paper p-1 shadow-[4px_5px_0_0_rgba(0,0,0,0.6)]">
          <Thumb id={scene.image} className="h-[170px] w-full" />
          <p className="pt-1 text-center text-[11px] font-semibold text-ink">{L.guide}</p>
        </div>
      )}

      <div className="absolute inset-x-5 bottom-[150px]">
        <p className="font-display text-[26px] font-semibold leading-[1.05] tracking-[-0.015em]">{scene.shows}</p>
        {scene.line && <p className="mt-2 inline-block bg-honey px-2 py-0.5 text-[16px] font-semibold text-ink">”{scene.line}”</p>}
        <p className="mt-2 text-[14px] leading-snug text-white/75">{demo.recording.hint}</p>
      </div>

      <div className="absolute inset-x-5 bottom-[46px] flex items-center justify-between">
        <div className="flex w-[96px] gap-1.5">
          {c.scenes.slice(0, at).map((s, i) => (
            <span key={i} className="relative">
              {s.image && <Thumb id={s.image} className="h-[52px] w-[39px] rounded-md opacity-80" />}
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-sage text-white">
                <CheckIcon className="h-2.5 w-2.5" strokeWidth={3} />
              </span>
            </span>
          ))}
        </div>
        <span className="flex h-[78px] w-[78px] items-center justify-center rounded-full border-[5px] border-white">
          <span className="h-[30px] w-[30px] rounded-md bg-glow" />
        </span>
        <p className="w-[96px] text-right text-[15px] font-semibold tabular-nums">
          0,8 / {scene.seconds},0 s
          <span className="block text-[12px] font-medium text-white/60">{total} s totalt</span>
        </p>
      </div>
    </div>
  );
};

// ─── Hur det gick ────────────────────────────────────────────────────────────

export const MockResultat = () => (
  <div className="relative h-full">
    <Header title={L.howItWent} />
    <div className="mx-5 flex items-center justify-between rounded-2xl bg-ink p-4 text-paper">
      <div>
        <p className="text-[13px] font-semibold text-honey">{L.week}</p>
        <p className="font-display text-[40px] font-semibold leading-none tracking-[-0.03em]">{L.weekScore}</p>
      </div>
      <div className="flex gap-2">
        {demo.pace.split(/\s+och\s+/).map((d) => (
          <span key={d} className="flex flex-col items-center gap-1.5 text-[12px] font-semibold text-paper/70">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-glow text-ink">
              <CheckIcon className="h-5 w-5" strokeWidth={3} />
            </span>
            {d.slice(0, 3)}
          </span>
        ))}
      </div>
    </div>
    <ul className="mt-3 space-y-2 px-5">
      {demo.results.map((r) => (
        <li key={r.title} className="flex gap-3 rounded-2xl bg-paper p-2.5">
          <Thumb id={r.image} className="h-[112px] w-[84px] shrink-0 rounded-lg" />
          <div className="flex min-w-0 flex-1 flex-col py-0.5">
            <p className="text-[16px] font-semibold leading-tight">{r.title}</p>
            <p className="mt-1 text-[12px] text-ink-3">
              {r.day} ·{" "}
              <span className={cn("font-semibold", r.fromPlan ? "text-sage" : "text-ink-2")}>{r.fromPlan ? L.fromPlan : L.own}</span>
            </p>
            <p className="mt-auto flex items-baseline gap-2">
              <span className="font-display text-[24px] font-semibold leading-none tracking-[-0.02em] tabular-nums">{r.views}</span>
              <span className="text-[12px] text-ink-3">{L.views}</span>
              <span className="ml-auto flex items-center gap-1 text-[13px] font-semibold tabular-nums text-ink-2">
                <Heart className="h-3.5 w-3.5 fill-glow text-glow" /> {r.likes}
              </span>
            </p>
          </div>
        </li>
      ))}
    </ul>
    <TabBar active={2} />
  </div>
);

// ─── Planen ──────────────────────────────────────────────────────────────────

export const MockPlan = ({ className }: { className?: string }) => (
  <div
    className={cn("rounded-xl border border-ink/15 bg-paper p-4 shadow-lift sm:p-5", className)}
    role="img"
    aria-label={`Planen för ${demo.business.name}: ${demo.plan.length} platser, ${demo.pace.toLowerCase()}`}
  >
    <div aria-hidden>
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-ink-3">
            {demo.business.name} · {demo.business.city}
          </p>
          <p className="font-display text-2xl font-semibold tracking-[-0.02em]">{L.plan}</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-md bg-ink/[0.06] px-2.5 py-1 text-xs font-semibold text-ink-2">
          <CalendarDays className="h-3.5 w-3.5" /> {demo.pace}
        </span>
      </div>
      <div className="mt-4 grid grid-cols-5 gap-1.5 sm:gap-2">
        {demo.plan.map((s, i) => {
          const c = concept(s.conceptId);
          const now = s.status === "nu";
          const done = s.status === "gjord";
          return (
            <div key={i} className={cn("min-w-0", now && "-translate-y-2")}>
              <div className={cn("relative overflow-hidden rounded-lg", now && "ring-[3px] ring-glow ring-offset-2 ring-offset-paper")}>
                <Thumb id={c.image} className={cn("aspect-[9/14] w-full", done && "opacity-60 saturate-50")} />
                {done && (
                  <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-sage text-white">
                    <CheckIcon className="h-3 w-3" strokeWidth={3} />
                  </span>
                )}
                {s.alternativeIds && <span className="absolute bottom-1.5 right-1.5 bg-paper px-1 text-[0.625rem] font-semibold">+{s.alternativeIds.length}</span>}
              </div>
              <p className={cn("mt-2 text-[0.6875rem] font-semibold", now ? "text-glow" : "text-ink-3")}>
                {s.day} · {now ? L.now : done ? L.done : L.next}
              </p>
              <p className="line-clamp-2 text-[0.6875rem] font-medium leading-snug sm:text-xs">{c.title}</p>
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
        <p className="font-display text-xl font-semibold tracking-[-0.02em]">{L.library}</p>
        <span className="rounded-md bg-ink/[0.06] px-2.5 py-1 text-xs font-semibold text-ink-2">
          {L.fit}: {demo.business.name}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-lg border border-ink/15 bg-background px-3 py-2">
        <Search className="h-4 w-4 shrink-0 text-ink-3" />
        <span className="truncate text-sm text-ink-2">{L.askPlaceholder}</span>
        <span className="ml-auto rounded-md bg-ink px-2.5 py-1 text-xs font-semibold text-paper">{L.ask}</span>
      </div>
      <div className="mt-2 divide-y divide-border">
        {demo.library.slice(0, rows).map((clip, i) => (
          <div key={clip.title} className="flex items-center gap-3 py-2">
            <Thumb id={clip.image} className="h-14 w-10 shrink-0 rounded-md" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{clip.title}</p>
              <p className="truncate text-xs text-ink-3">
                {clip.market} · {clip.format} · {clip.age}
              </p>
            </div>
            <div className="hidden items-center gap-1 md:flex">
              {clip.requires.slice(0, 2).map((r) => (
                <span key={r} className="rounded-md bg-ink/[0.05] px-2 py-0.5 text-xs text-ink-2">
                  {r}
                </span>
              ))}
            </div>
            <LaneBadge lane={clip.lane} label={demo.laneNames[clip.lane]} />
            {i === 0 && <span className="hidden rounded-md bg-glow px-2.5 py-1 text-xs font-semibold text-ink sm:inline">{L.makeConcept}</span>}
          </div>
        ))}
      </div>
    </div>
  </BrowserFrame>
);

// ─── Väljare ─────────────────────────────────────────────────────────────────

const phoneLabels: Record<Exclude<MockId, "plan" | "bibliotek">, string> = {
  nu: `LeTrend i mobilen: vad ${demo.business.name} ska filma nu`,
  koncept: "LeTrend i mobilen: ett koncept med referens, förhandsvisning och scener",
  inspelning: "LeTrend i mobilen: klippmallen visar scenen som ska spelas in",
  resultat: `LeTrend i mobilen: hur det gick med ${demo.business.name} publicerade klipp`,
};

/** Rätt skärm i rätt ram. */
const ProductMock = ({ id, className }: { id: MockId; className?: string }) => {
  if (id === "plan") return <MockPlan className={className} />;
  if (id === "bibliotek") return <MockBibliotek className={className} />;
  return (
    <PhoneFrame className={className} label={phoneLabels[id]} dark={id === "inspelning"}>
      {id === "nu" && <MockNu />}
      {id === "koncept" && <MockKoncept />}
      {id === "inspelning" && <MockInspelning />}
      {id === "resultat" && <MockResultat />}
    </PhoneFrame>
  );
};

export const SampleNote = ({ className }: { className?: string }) => <p className={cn("text-xs text-ink-3", className)}>{L.sampleData}</p>;

export default ProductMock;
