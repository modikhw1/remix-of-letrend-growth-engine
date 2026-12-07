import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check as CheckIcon } from "lucide-react";
import Layout from "@/components/Layout";
import Seo from "@/components/site/Seo";
import { organizationLd } from "@/components/site/organizationLd";
import Reveal from "@/components/site/Reveal";
import Closing from "@/components/site/Closing";
import FaqList from "@/components/site/FaqList";
import CompareTable from "@/components/site/CompareTable";
import { ButtonLink, Section, SectionHead, TextLink } from "@/components/site/ui";
import ProductMock, { MockNu, SampleNote } from "@/components/product/mocks";
import { ClipTile, PhoneFrame } from "@/components/product/frames";
import SceneStage from "@/components/viz/SceneStage";
import ModulationDemo from "@/components/viz/ModulationDemo";
import TrendLanes from "@/components/viz/TrendLanes";
import CostBars from "@/components/viz/CostBars";
import { home } from "@/content/home";
import { engine } from "@/content/engine";
import { pricing } from "@/content/pricing";
import { examples } from "@/content/examples";
import { demo } from "@/content/demo";
import { SITE_URL } from "@/config";
import { cn } from "@/lib/utils";
import { exampleImages } from "@/content/exampleImages";

// ─── Hjälten ─────────────────────────────────────────────────────────────────

const HeroVisual = () => {
  const m = home.modulation;
  return (
    <div className="relative mx-auto flex w-full max-w-[560px] items-center justify-center pb-6 pt-4 lg:max-w-none">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(closest-side, hsl(var(--glow) / 0.22), transparent 70%)" }}
      />
      {/* Referensen */}
      <div className="relative z-0 hidden w-[30%] -rotate-6 translate-x-[14%] translate-y-6 sm:block">
        <div className="rounded-[22px] bg-ink p-1.5 shadow-lift [container-type:inline-size]">
          <SceneStage venue="source" beat={1} label={m.modes.source} alt={`${m.modes.source}: ${m.source.label}. ${m.source.caption}`} className="rounded-[17px]" />
        </div>
        <p className="mt-2 text-center font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ink-3">{m.source.label}</p>
      </div>
      {/* Planen i mobilen */}
      <div className="relative z-10 w-[62%] sm:w-[42%]">
        <PhoneFrame label={`LeTrend i mobilen: vad ${demo.business.name} ska filma nu`} className="max-w-none">
          <MockNu />
        </PhoneFrame>
      </div>
      {/* Er version */}
      <div className="relative z-0 w-[36%] -translate-x-[12%] translate-y-10 rotate-6 sm:w-[30%] sm:-translate-x-[14%]">
        <div className="rounded-[22px] bg-ink p-1.5 shadow-lift [container-type:inline-size]">
          <SceneStage
            venue="kafe"
            beat={2}
            subtitle={m.scripts[0]?.subtitles[2]}
            label={m.modes.yours}
            alt={`${m.modes.yours}: ${m.venues[0].caption}`}
            className="rounded-[17px]"
          />
        </div>
        <p className="mt-2 text-center font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ink-3">{m.venues[0].label}</p>
      </div>
    </div>
  );
};

const Hero = () => (
  <section className="relative overflow-hidden pb-10 pt-8 sm:pt-14">
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:radial-gradient(hsl(var(--foreground)/0.09)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_70%_60%_at_70%_30%,#000,transparent)]"
    />
    <div className="wrap relative grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-6">
      <div>
        <p className="eyebrow mb-5">{home.hero.eyebrow}</p>
        <h1 className="t-display text-[2.55rem] sm:text-6xl lg:text-[4.1rem]">{home.hero.title}</h1>
        <p className="lede mt-6 max-w-xl">{home.hero.lede}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {home.hero.primary && <ButtonLink cta={home.hero.primary} size="lg" />}
          {home.hero.secondary && <ButtonLink cta={home.hero.secondary} variant="ghost" size="lg" arrow={false} />}
        </div>
        <ul className="mt-8 flex flex-wrap gap-2">
          {home.hero.chips.map((c) => (
            <li key={c} className="chip">
              <CheckIcon className="h-3 w-3 text-sage" aria-hidden /> {c}
            </li>
          ))}
        </ul>
      </div>
      <HeroVisual />
    </div>
  </section>
);

const Ticker = () => (
  <div className="border-y border-border bg-paper/60">
    <div className="wrap flex items-center gap-4 py-3">
      <span className="flex shrink-0 items-center gap-2 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-ink">
        <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-glow" />
        {home.ticker.label}
      </span>
      <div className="mask-fade-x relative flex-1 overflow-hidden">
        <div className="marquee-x flex w-max gap-10 whitespace-nowrap text-sm text-ink-2">
          {[0, 1].map((dup) => (
            <ul key={dup} className="flex gap-10" aria-hidden={dup === 1}>
              {home.ticker.items.map((t) => (
                <li key={t} className="flex items-center gap-10">
                  {t}
                  <span className="h-1 w-1 rounded-full bg-ink/20" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// ─── Vad LeTrend är ──────────────────────────────────────────────────────────

const PillarArt = ({ i }: { i: number }) => {
  if (i === 0)
    return (
      <div className="flex items-end gap-1.5">
        {["UK", "KR", "US", "DE", "SE"].map((t, n) => (
          <ClipTile key={t} seed={n} tag={t} className={cn("w-9", n === 4 && "ring-2 ring-glow ring-offset-2 ring-offset-paper")} />
        ))}
      </div>
    );
  if (i === 1)
    return (
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink font-display text-lg font-semibold text-paper">{demo.cm.name.slice(0, 1)}</span>
        <div className="space-y-1.5">
          <span className="flex w-fit items-center gap-1.5 rounded-full bg-sage/15 px-2.5 py-1 text-xs font-medium text-sage">
            <CheckIcon className="h-3 w-3" /> Godkänt av {demo.cm.name}
          </span>
          <span className="block h-1.5 w-32 rounded-full bg-ink/10" />
        </div>
      </div>
    );
  return (
    <div>
      <div className="flex h-9 gap-1">
        {[
          ["Krok", 16],
          ["Upplägg", 28],
          ["Vändning", 32],
          ["Poäng", 24],
        ].map(([l, w], n) => (
          <span
            key={l}
            style={{ width: `${w}%` }}
            className={cn("flex items-center justify-center rounded-lg text-[0.625rem] font-medium", n === 2 ? "bg-glow text-ink" : "bg-ink/[0.07] text-ink-2")}
          >
            {l}
          </span>
        ))}
      </div>
      <span className="mt-2 block font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ink-3">Klippmall · 0:19</span>
    </div>
  );
};

const What = () => (
  <Section>
    <SectionHead heading={home.what} />
    <div className="grid gap-4 md:grid-cols-3">
      {home.what.pillars.map((p, i) => (
        <Reveal key={p.title} delay={i * 90} className="surface flex flex-col p-7">
          <span className="font-mono text-xs text-ink-3">0{i + 1}</span>
          <h3 className="t-card mt-3 text-2xl">{p.title}</h3>
          <p className="mt-3 flex-1 leading-relaxed text-ink-2">{p.body}</p>
          <div className="mt-8 border-t border-border pt-6">
            <PillarArt i={i} />
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
);

// ─── Världsmotorn och scenen (mörkt) ─────────────────────────────────────────

const EngineBlock = () => (
  <section className="px-3 sm:px-4">
    <div className="on-dark grain overflow-hidden rounded-[32px] bg-espresso text-paper">
      <div className="wrap py-20 sm:py-28">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHead heading={home.engine} className="mb-10" />
            <ul className="space-y-6">
              {home.engine.points.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 80} className="grid grid-cols-[2rem_1fr] gap-2">
                  <span className="pt-1 font-mono text-xs text-glow">0{i + 1}</span>
                  <div>
                    <h3 className="t-card text-lg">{p.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-paper/65">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
            <TextLink cta={home.engine.cta} dark className="mt-10" />
          </div>
          <Reveal delay={120}>
            <TrendLanes viz={engine.viz} dark />
          </Reveal>
        </div>

        <div className="my-20 h-px bg-white/10 sm:my-28" />

        <SectionHead heading={home.modulation} wide>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-xs text-paper/70">
            <span className="mono-label text-paper/45">Koncept</span> {home.modulation.conceptTitle}
          </p>
        </SectionHead>
        <ModulationDemo content={home.modulation} />
        <div className="mt-12">
          <TextLink cta={home.modulation.cta} dark />
        </div>
      </div>
    </div>
  </section>
);

// ─── Så funkar det ───────────────────────────────────────────────────────────

const How = () => {
  const [active, setActive] = useState(0);
  const step = home.how.steps[active];
  const wide = step.mock === "bibliotek" || step.mock === "plan";
  return (
    <Section>
      <SectionHead heading={home.how} />
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <ol className="grid gap-2">
          {home.how.steps.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                aria-current={active === i ? "step" : undefined}
                className={cn(
                  "w-full rounded-3xl border p-5 text-left transition-all duration-300 sm:p-6",
                  active === i ? "border-ink/15 bg-paper shadow-soft" : "border-transparent hover:bg-ink/[0.03]",
                )}
              >
                <span className="flex items-center justify-between gap-4">
                  <span className="flex items-baseline gap-3">
                    <span className={cn("font-mono text-xs", active === i ? "text-glow" : "text-ink-3")}>0{i + 1}</span>
                    <span className="t-card text-xl sm:text-2xl">{s.title}</span>
                  </span>
                  <span className={cn("chip hidden shrink-0 sm:inline-flex", active === i && "border-ink/20")}>{s.who}</span>
                </span>
                <span className={cn("mt-2 block pl-8 leading-relaxed text-ink-2", active !== i && "hidden sm:block sm:text-ink-3")}>{s.body}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="relative flex min-h-[420px] items-center justify-center rounded-[32px] bg-ink/[0.045] p-6 sm:min-h-[600px] sm:p-10">
          <div key={step.mock + active} className={cn("w-full animate-scale-in", wide ? "max-w-xl" : "max-w-[280px]")}>
            <ProductMock id={step.mock} />
          </div>
          <SampleNote className="absolute bottom-4 right-6" />
        </div>
      </div>
      <div className="mt-10">
        <TextLink cta={home.how.cta} />
      </div>
    </Section>
  );
};

// ─── Exempel ─────────────────────────────────────────────────────────────────

const Examples = () => (
  <Section>
    <div className="flex flex-wrap items-end justify-between gap-6">
      <SectionHead heading={home.examples} className="mb-0 sm:mb-0" />
      <TextLink cta={home.examples.cta} />
    </div>
    <div className="mt-10 grid gap-4 md:grid-cols-2">
      {examples.businesses.map((b, i) => (
        <Reveal key={b.id} delay={i * 100}>
          <Link to={`/exempel#${b.id}`} className="group relative block overflow-hidden rounded-[28px] bg-ink">
            <img
              src={exampleImages[b.id]?.src}
              alt={exampleImages[b.id]?.alt ?? b.name}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <span className="absolute left-5 top-5 rounded-full bg-paper/90 px-3 py-1 font-mono text-[0.625rem] font-medium uppercase tracking-[0.1em] text-ink">
              Exempel · inte kund
            </span>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-paper">
              <div>
                <p className="text-sm text-paper/70">
                  {b.type} · {b.city}
                </p>
                <h3 className="t-card text-2xl sm:text-3xl">{b.name}</h3>
                <p className="mt-1 text-sm text-paper/70">{b.concepts.length} koncept, ett i varje fack</p>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-paper text-ink transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  </Section>
);

// ─── Originalitet och paket ──────────────────────────────────────────────────

const Originality = () => (
  <Section paper>
    <Reveal className="mx-auto max-w-4xl text-center">
      <p className="eyebrow mb-6">{home.originality.eyebrow}</p>
      <h2 className="t-display text-4xl sm:text-6xl">{home.originality.title}</h2>
      {home.originality.body && <p className="lede mx-auto mt-6 max-w-2xl">{home.originality.body}</p>}
      <div className="mt-9">
        <ButtonLink cta={home.originality.cta} variant="ghost" size="lg" />
      </div>
    </Reveal>
  </Section>
);

const PricingTeaser = () => (
  <Section>
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div>
        <SectionHead heading={home.pricing} className="mb-8 sm:mb-8" />
        <ButtonLink cta={home.pricing.cta} />
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {pricing.plans.map((p, i) => (
          <Reveal
            key={p.name}
            delay={i * 80}
            className={cn("flex flex-col rounded-[24px] border p-6", p.highlight ? "border-ink bg-ink text-paper" : "border-border bg-paper")}
          >
            <span className={cn("mono-label", p.highlight ? "text-glow" : "text-ink-3")}>{p.badge ?? `0${i + 1}`}</span>
            <h3 className="t-card mt-3 text-2xl">{p.name}</h3>
            <p className={cn("mt-2 flex-1 text-sm leading-snug", p.highlight ? "text-paper/65" : "text-ink-2")}>{p.tagline}</p>
            {p.price ? (
              <>
                <p className="mt-6">
                  {p.pricePrefix && <span className={cn("mr-1 text-sm", p.highlight ? "text-paper/60" : "text-ink-3")}>{p.pricePrefix}</span>}
                  <span className="font-display text-3xl font-semibold tracking-[-0.03em]">{p.price}</span>
                </p>
                <p className={cn("text-xs", p.highlight ? "text-paper/50" : "text-ink-3")}>{p.unit}</p>
              </>
            ) : (
              <p className="mt-6 font-display text-xl font-semibold tracking-[-0.02em]">{p.unit}</p>
            )}
          </Reveal>
        ))}
      </div>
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
    <Ticker />
    <What />
    <EngineBlock />
    <How />

    <Section paper>
      <SectionHead heading={home.cost} />
      <Reveal>
        <CostBars cost={home.cost} className="bg-background" />
      </Reveal>
    </Section>

    <Section>
      <SectionHead heading={home.compare} />
      <Reveal>
        <CompareTable table={home.compare.table} />
      </Reveal>
      <div className="mt-10">
        <TextLink cta={home.compare.cta} />
      </div>
    </Section>

    <Examples />
    <Originality />
    <PricingTeaser />

    <Section tight>
      <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <div>
          <h2 className="t-section text-[2rem] sm:text-5xl">{home.faq.title}</h2>
          <Link to={home.faq.cta.to} className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium underline decoration-ink/25 underline-offset-[5px] hover:decoration-glow">
            {home.faq.cta.label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <FaqList items={home.faq.items} />
      </div>
    </Section>

    <Closing title={home.final.title} body={home.final.body} />
  </Layout>
);

export default Home;
