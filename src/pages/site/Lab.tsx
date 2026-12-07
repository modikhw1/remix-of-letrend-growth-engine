import Layout from "@/components/Layout";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Closing from "@/components/site/Closing";
import { SectionHead } from "@/components/site/ui";
import SceneStage from "@/components/viz/SceneStage";
import ClusterField from "@/components/viz/ClusterField";
import ClipFrame from "@/components/viz/ClipFrame";
import { clips } from "@/content/media";
import { cn } from "@/lib/utils";
import { lab as c } from "@/content/lab";
import { home } from "@/content/home";

const m = home.modulation;

// Fyra led: det riktiga klippet, läsningen, scenen som trådmodell och er version.
const Stage = ({ i, alt }: { i: number; alt: string }) => {
  if (i === 0) return <ClipFrame src={clips.bar.video} poster={clips.bar.poster} alt={alt} />;
  if (i === 1) return <ClipFrame src={clips.bar.read} alt={alt} tags={m.readTags} />;
  if (i === 2) return <SceneStage venue="kafe" mode="read" beat={0} alt={alt} className="rounded-none" />;
  return <SceneStage venue="kafe" beat={3} subtitle={m.scripts[0]?.subtitles[3]} alt={alt} className="rounded-none" />;
};

const Lab = () => (
  <Layout>
    <Seo seo={c.seo} crumbs={[{ name: "LeTrend Lab", to: "/labbet" }]} />
    <div className="on-dark bg-espresso text-paper">
      <PageHero dark hero={c.hero} className="pb-10 sm:pb-14" />

      {/* Rubrikerna */}
      <section className="wrap pb-20 sm:pb-28">
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {c.headlines.map((h, i) => (
            <Reveal as="li" key={h.title} delay={(i % 4) * 70} className="flex flex-col justify-between gap-6 bg-espresso p-6 sm:min-h-[11rem]">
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
                <div className={cn("[container-type:inline-size]", i === 0 || i === 3 ? "print" : "border border-honey/50 p-1")} style={{ ["--tilt" as string]: i === 0 ? "-1.5deg" : i === 3 ? "1.5deg" : "0deg" }}>
                  <Stage i={i} alt={`${s.title}: ${s.body}`} />
                </div>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="text-xs text-glow">{s.label}</span>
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
              <li key={s} className={cn("px-3 py-1 font-display text-xl font-medium tracking-[-0.01em] sm:text-2xl", i % 3 === 0 ? "bg-honey text-ink" : "bg-white/10 text-paper/90")} style={{ transform: `rotate(${((i * 7) % 5) - 2}deg)` }}>
                {s}
              </li>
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
                <span className="hand w-fit text-[1.25rem] text-honey">{o.status}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </div>
    <div>
      <div>
        <Closing title={c.closing.title} body={c.closing.body} />
      </div>
    </div>
  </Layout>
);

export default Lab;
