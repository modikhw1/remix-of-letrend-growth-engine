import Layout from "@/components/Layout";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Closing from "@/components/site/Closing";
import { SectionHead } from "@/components/site/ui";
import SceneStage from "@/components/viz/SceneStage";
import ClusterField from "@/components/viz/ClusterField";
import type { StageMode, VenueId } from "@/components/viz/scene/engine";
import { lab as c } from "@/content/lab";
import { home } from "@/content/home";

const m = home.modulation;

// Fyra led: referens, läsning, rendering, anpassning.
const stageProps: { venue: VenueId; mode: StageMode; beat: number; subtitle?: string }[] = [
  { venue: "source", mode: "render", beat: 1 },
  { venue: "source", mode: "read", beat: 0 },
  { venue: "kafe", mode: "render", beat: 2, subtitle: m.scripts[0]?.subtitles[2] },
  { venue: "bar", mode: "render", beat: 1, subtitle: m.scripts[1]?.subtitles[1] },
];

const Lab = () => (
  <Layout>
    <Seo seo={c.seo} crumbs={[{ name: "LeTrend Lab", to: "/labbet" }]} />
    <div className="on-dark bg-espresso text-paper">
      <PageHero dark hero={c.hero} className="pb-10 sm:pb-14" />

      {/* Rubrikerna */}
      <section className="wrap pb-20 sm:pb-28">
        <ul className="grid gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {c.headlines.map((h, i) => (
            <Reveal as="li" key={h.title} delay={(i % 4) * 70} className="flex flex-col justify-between gap-6 bg-espresso p-6 sm:min-h-[11rem]">
              <span className="font-mono text-[0.6875rem] text-paper/35">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="t-card text-xl sm:text-[1.375rem]">{h.title}</h2>
                <p className="mt-2 text-sm leading-snug text-paper/55">{h.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Från referens till er version */}
      <section className="border-t border-white/10 py-20 sm:py-28">
        <div className="wrap">
          <SectionHead heading={c.pipeline} wide />
          <ol className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {c.pipeline.stages.map((s, i) => (
              <Reveal as="li" key={s.label} delay={i * 110}>
                <div className="rounded-[26px] border border-white/10 bg-black/30 p-1.5 [container-type:inline-size]">
                  <SceneStage {...stageProps[i]} tags={m.readTags} alt={`${s.title}: ${s.body}`} className="rounded-[20px]" />
                </div>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-glow">{s.label}</span>
                  <h3 className="t-card text-lg sm:text-xl">{s.title}</h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-paper/60">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Kluster */}
      <section className="border-t border-white/10 py-20 sm:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHead heading={c.clusters} className="mb-6 sm:mb-8" />
            <p className="text-xs text-paper/40">{c.clusters.disclaimer}</p>
          </div>
          <Reveal delay={100}>
            <ClusterField labels={c.clusters.labels} legendHit={c.clusters.legendHit} legendMiss={c.clusters.legendMiss} />
          </Reveal>
        </div>
      </section>

      {/* Signaler */}
      <section className="border-t border-white/10 py-20 sm:py-28">
        <div className="wrap">
          <SectionHead heading={c.signals} />
          <ul className="flex flex-wrap gap-2.5">
            {c.signals.items.map((s, i) => (
              <Reveal as="li" key={s} delay={i * 40} className="rounded-full border border-white/15 px-5 py-2.5 font-display text-xl font-medium tracking-[-0.01em] text-paper/85 sm:text-2xl">
                {s}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Pågående */}
      <section className="border-t border-white/10 py-20 sm:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHead heading={c.ongoing} className="mb-0 sm:mb-0" />
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {c.ongoing.items.map((o) => (
              <Reveal as="li" key={o.title} className="grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8">
                <div>
                  <h3 className="t-card text-lg">{o.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-paper/60">{o.body}</p>
                </div>
                <span className="flex w-fit items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-paper/60">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-glow" />
                  {o.status}
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </div>
    <div className="bg-espresso pt-3 sm:pt-4">
      <div className="[&>section>div]:bg-espresso-2">
        <Closing title={c.closing.title} body={c.closing.body} />
      </div>
    </div>
  </Layout>
);

export default Lab;
