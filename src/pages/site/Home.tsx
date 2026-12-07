import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import Seo from "@/components/site/Seo";
import { organizationLd } from "@/components/site/organizationLd";
import Closing from "@/components/site/Closing";
import FaqList from "@/components/site/FaqList";
import CompareTable from "@/components/site/CompareTable";
import { Note, Photo, Print, Sticker } from "@/components/site/Print";
import { ButtonLink, Section, SectionHead, TextLink } from "@/components/site/ui";
import ProductMock, { SampleNote } from "@/components/product/mocks";
import ClipFrame from "@/components/viz/ClipFrame";
import SceneStage from "@/components/viz/SceneStage";
import ModulationDemo from "@/components/viz/ModulationDemo";
import TrendLanes from "@/components/viz/TrendLanes";
import CostBars from "@/components/viz/CostBars";
import { useClipBeat } from "@/components/viz/useClipBeat";
import { home } from "@/content/home";
import { engine } from "@/content/engine";
import { pricing } from "@/content/pricing";
import { examples } from "@/content/examples";
import { clips, cutouts, frames, images, photos } from "@/content/media";
import { SITE_URL } from "@/config";
import { cn } from "@/lib/utils";
import { exampleImages } from "@/content/exampleImages";

// ─── Hjälten: klippet och er version, i takt ─────────────────────────────────

const HeroVisual = () => {
  const m = home.modulation;
  const box = useRef<HTMLDivElement | null>(null);
  const video = useRef<HTMLVideoElement | null>(null);
  const { beat } = useClipBeat(video, box, { beats: clips.bar.beats, duration: clips.bar.duration });
  return (
    <div ref={box} className="relative mx-auto w-full max-w-[520px] pb-10 pt-6 lg:max-w-none">
      <div className="grid grid-cols-[1fr_0.86fr] items-start gap-4 sm:gap-6">
        <div className="[container-type:inline-size]">
          <Print tilt={-2.5} tape>
            <ClipFrame ref={video} self={false} src={clips.bar.video} poster={clips.bar.poster} alt={`${m.source.label}: ${m.source.caption}`} />
          </Print>
<p className="mt-4 text-xs text-ink-3">{m.source.credit}</p>
        </div>
        <div className="mt-[22%] [container-type:inline-size]">
          <Print tilt={3} delay={120}>
            <SceneStage venue="kafe" beat={beat} subtitle={m.scripts[0]?.subtitles[beat]} alt={`${m.modes.yours}: ${m.venues[0].caption}`} className="rounded-none" />
          </Print>
        </div>
      </div>
      <Note className="absolute right-[2%] top-0 w-[38%] text-right sm:text-[1.75rem]" tilt={4}>
        {home.hero.notes.yours}
        <svg viewBox="0 0 40 46" aria-hidden className="ml-auto mr-6 mt-1 h-9 w-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M30 3C17 10 12 22 15 40" />
          <path d="M6 31l9 10 8-11" />
        </svg>
      </Note>
      <Note className="absolute bottom-0 left-[30%] sm:text-[1.75rem]" tilt={-4}>
        {home.hero.notes.source}
      </Note>
    </div>
  );
};

const Hero = () => (
  <section className="overflow-hidden pb-12 pt-8 sm:pt-14">
    <div className="wrap grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
      <div>
        <p className="eyebrow mb-4">{home.hero.eyebrow}</p>
        <h1 className="t-display text-[2.55rem] sm:text-6xl lg:text-[4.1rem]">{home.hero.title}</h1>
        <p className="lede mt-6 max-w-xl">{home.hero.lede}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {home.hero.primary && <ButtonLink cta={home.hero.primary} variant="glow" size="lg" />}
          {home.hero.secondary && <ButtonLink cta={home.hero.secondary} variant="ghost" size="lg" />}
        </div>
        <p className="mt-7 text-sm text-ink-2">{home.hero.chips.join(" · ")}</p>
      </div>
      <HeroVisual />
    </div>
  </section>
);

// ─── Vad LeTrend är ──────────────────────────────────────────────────────────

const What = () => (
  <Section paper>
    <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
        <Photo src={photos.filmarMat} alt="En hand håller en mobil och filmar tallrikar på ett bord" tilt={-2} tape />
        <Note className="absolute -bottom-9 right-2" tilt={-3}>
          {home.what.photoNote}
        </Note>
      </div>
      <div>
        <SectionHead heading={home.what} className="mb-8 sm:mb-10" />
        <dl className="border-t border-ink/15">
          {home.what.pillars.map((p) => (
            <div key={p.title} className="grid gap-2 border-b border-ink/15 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
              <dt className="t-card text-xl sm:text-2xl">{p.title}</dt>
              <dd className="leading-relaxed text-ink-2">{p.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </Section>
);

// ─── Samma idé, er lokal. Och motorn bakom (mörkt) ───────────────────────────

const EngineBlock = () => (
  <section className="on-dark bg-espresso text-paper">
    <div className="wrap py-20 sm:py-28">
      <SectionHead heading={home.modulation} wide>
        <p className="mt-5 text-sm text-paper/60">
          Koncept: <span className="font-semibold text-paper">{home.modulation.conceptTitle}</span>
        </p>
      </SectionHead>
      <ModulationDemo content={home.modulation} />
      <div className="mt-12">
        <TextLink cta={home.modulation.cta} dark />
      </div>

      <div className="mt-20 grid items-start gap-12 border-t border-white/15 pt-20 sm:mt-28 sm:pt-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHead heading={home.engine} className="mb-10" />
          <dl>
            {home.engine.points.map((p) => (
              <div key={p.title} className="border-t border-white/15 py-5">
                <dt className="t-card text-lg">{p.title}</dt>
                <dd className="mt-1.5 leading-relaxed text-paper/65">{p.body}</dd>
              </div>
            ))}
          </dl>
          <TextLink cta={home.engine.cta} dark className="mt-6" />
        </div>
        <TrendLanes viz={engine.viz} dark />
      </div>
    </div>
  </section>
);

// ─── Appen: kundens upplevelse ───────────────────────────────────────────────

const How = () => {
  const [active, setActive] = useState(0);
  const step = home.how.steps[active];
  return (
    <Section>
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_minmax(0,26rem)] lg:gap-20">
        <div className="min-w-0">
          <SectionHead heading={home.how} className="mb-8 sm:mb-10" />
          <ol className="border-t border-ink/15">
            {home.how.steps.map((s, i) => (
              <li key={s.title} className="border-b border-ink/15">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={active === i ? "step" : undefined}
                  className={cn("grid w-full grid-cols-[1.75rem_1fr] gap-x-3 py-5 text-left transition-colors", active !== i && "text-ink-3 hover:text-ink")}
                >
                  <span className={cn("t-card text-xl", active === i ? "text-glow" : "text-ink-3")}>{i + 1}</span>
                  <span>
                    <span className="t-card block text-xl sm:text-2xl">{s.title}</span>
                    {active === i && (
                      <>
                        <span className="mt-2 block max-w-lg leading-relaxed text-ink-2">{s.body}</span>
                        <span className="mt-2 block text-sm font-semibold text-ink">{s.who}</span>
                      </>
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <TextLink cta={home.how.cta} />
            <SampleNote />
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[20rem] lg:max-w-none">
          <div aria-hidden className="absolute -inset-x-6 bottom-6 top-10 -rotate-2 bg-honey sm:-inset-x-10" />
          <div className="relative mx-auto w-[86%] max-w-[20rem]">
            <ProductMock id={step.mock} className="max-w-none" />
          </div>
          <Sticker src={cutouts.barista} alt="" tilt={-5} className="absolute -left-10 bottom-10 hidden w-[38%] sm:block lg:-left-24" />
        </div>
      </div>
    </Section>
  );
};

// ─── Människorna ─────────────────────────────────────────────────────────────

const People = () => (
  <Section paper className="overflow-hidden">
    <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
      <div className="relative mx-auto w-full max-w-xl pb-16 lg:max-w-none">
        <Photo src={photos.teamTavla} alt="Fem unga personer runt ett bord med datorer och anteckningar" ratio="aspect-[3/2]" tilt={-1.5} tape className="w-[88%]" />
        <Photo
          src={photos.studioVagg}
          alt="En person klipper video vid en skärm, väggen full av utskrivna bilder"
          ratio="aspect-[4/5]"
          tilt={4}
          delay={120}
          className="absolute bottom-0 right-0 w-[38%]"
        />
        {home.people.notes[0] && (
          <Note className="absolute -top-9 left-[8%]" tilt={-3}>
            {home.people.notes[0]}
          </Note>
        )}
      </div>
      <div>
        <SectionHead heading={home.people} className="mb-8 sm:mb-8" />
        {home.people.notes[1] && (
          <Note className="mb-8" tilt={-2}>
            ”{home.people.notes[1]}”
          </Note>
        )}
        <TextLink cta={home.people.cta} />
      </div>
    </div>
  </Section>
);

// ─── Exempel ─────────────────────────────────────────────────────────────────

const Examples = () => (
  <Section>
    <div className="flex flex-wrap items-end justify-between gap-6">
      <SectionHead heading={home.examples} className="mb-0 sm:mb-0" />
      <TextLink cta={home.examples.cta} />
    </div>
    <div className="mt-10 grid gap-5 md:grid-cols-2">
      {examples.businesses.map((b) => (
        <Link key={b.id} to={`/exempel#${b.id}`} className="group relative block overflow-hidden rounded-2xl bg-ink">
          <img
            src={exampleImages[b.id]?.src}
            alt={exampleImages[b.id]?.alt ?? b.name}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          <span className="absolute left-4 top-4 bg-paper px-2.5 py-1 text-xs font-semibold text-ink">Exempel, inte kund</span>
          <div className="absolute inset-x-0 bottom-0 p-6 text-paper">
            <p className="text-sm text-paper/70">
              {b.type} · {b.city}
            </p>
            <h3 className="t-card text-2xl underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-glow sm:text-3xl">{b.name}</h3>
            <p className="mt-1 text-sm text-paper/70">{b.concepts.length} koncept, ett i varje fack</p>
          </div>
        </Link>
      ))}
    </div>
  </Section>
);

// ─── Originalitet och paket ──────────────────────────────────────────────────

const Originality = () => (
  <Section paper className="overflow-hidden">
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,10rem)_1fr_minmax(0,10rem)] lg:gap-14">
      <Photo src={frames.barSkvaller} alt="Stillbild ur Elviras klipp: två bartendrar bakom baren" ratio="aspect-[9/16]" tilt={-4} className="hidden lg:block" />
      <div className="mx-auto max-w-3xl lg:text-center">
        <p className="eyebrow mb-4">{home.originality.eyebrow}</p>
        <h2 className="t-display text-4xl sm:text-6xl">{home.originality.title}</h2>
        {home.originality.body && <p className="lede mt-6 lg:mx-auto lg:max-w-2xl">{home.originality.body}</p>}
        <div className="mt-9">
          <ButtonLink cta={home.originality.cta} variant="ghost" size="lg" />
        </div>
      </div>
      <Print tilt={4} delay={120} className="hidden lg:block">
        <img src={images.renderKafe0} alt="Samma scen som lågpoly-rendering i ett kafé" loading="lazy" className="pixelated block aspect-[9/16] w-full object-cover" />
      </Print>
    </div>
  </Section>
);

const PricingTeaser = () => (
  <Section>
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div>
        <SectionHead heading={home.pricing} className="mb-8 sm:mb-8" />
        <ButtonLink cta={home.pricing.cta} />
      </div>
      <ul className="border-t-2 border-ink">
        {pricing.plans.map((p) => (
          <li key={p.name} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-ink/15 py-6">
            <h3 className="t-card text-2xl sm:text-3xl">
              {p.name}
              {p.highlight && p.badge && <span className="hand ml-3 inline-block -rotate-2 text-[1.375rem] text-glow">{p.badge}</span>}
            </h3>
            <p className="row-span-2 text-right">
              {p.price ? (
                <>
                  {p.pricePrefix && <span className="mr-1.5 text-sm text-ink-3">{p.pricePrefix}</span>}
                  <span className="font-display text-3xl font-semibold tracking-[-0.03em]">{p.price}</span>
                  <span className="block text-xs text-ink-3">{p.unit}</span>
                </>
              ) : (
                <span className="font-display text-xl font-semibold tracking-[-0.02em]">{p.unit}</span>
              )}
            </p>
            <p className="max-w-md text-sm leading-snug text-ink-2">{p.tagline}</p>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);

// ─── Sidan ───────────────────────────────────────────────────────────────────

const Home = () => (
  <Layout>
    <Seo
      seo={home.seo}
      faq={home.faq.items}
      jsonLd={[
        organizationLd,
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "LeTrend",
          url: SITE_URL,
          inLanguage: "sv-SE",
          publisher: { "@id": `${SITE_URL}/#organisation` },
        },
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "TikTok-marknadsföring för restauranger, kaféer och barer",
          serviceType: "TikTok-marknadsföring",
          provider: { "@id": `${SITE_URL}/#organisation` },
          areaServed: "SE",
          description: home.seo.description,
        },
      ]}
    />
    <Hero />
    <What />
    <EngineBlock />
    <How />
    <People />

    <Section>
      <SectionHead heading={home.cost} />
      <CostBars cost={home.cost} />
    </Section>

    <Section paper>
      <SectionHead heading={home.compare} />
      <CompareTable table={home.compare.table} />
      <div className="mt-10">
        <TextLink cta={home.compare.cta} />
      </div>
    </Section>

    <Examples />
    <Originality />
    <PricingTeaser />

    <Section tight paper>
      <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <div>
          <h2 className="t-section text-[2rem] sm:text-5xl">{home.faq.title}</h2>
          <TextLink cta={home.faq.cta} className="mt-6" />
        </div>
        <FaqList items={home.faq.items} />
      </div>
    </Section>

    <Closing title={home.final.title} body={home.final.body} />
  </Layout>
);

export default Home;
