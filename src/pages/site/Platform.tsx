import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Layout from "@/components/Layout";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Closing from "@/components/site/Closing";
import FaqList from "@/components/site/FaqList";
import { Section, SectionHead } from "@/components/site/ui";
import ProductMock, { MockBibliotek, MockNu, SampleNote } from "@/components/product/mocks";
import { PhoneFrame } from "@/components/product/frames";
import SceneStage from "@/components/viz/SceneStage";
import { platform as c } from "@/content/platform";
import { home } from "@/content/home";
import { cn } from "@/lib/utils";

const Platform = () => (
  <Layout>
    <Seo seo={c.seo} faq={c.faq.items} crumbs={[{ name: "Plattformen", to: "/plattformen" }]} />
    <PageHero
      hero={c.hero}
      aside={
        <div className="relative pb-10 pl-10 sm:pl-32">
          <MockBibliotek rows={5} />
          <div className="absolute -bottom-2 left-0 w-[36%] max-w-[180px]">
            <PhoneFrame label="LeTrend i mobilen" className="max-w-none">
              <MockNu />
            </PhoneFrame>
          </div>
        </div>
      }
    />

    <Section paper>
      <SectionHead heading={c.surfaces} />
      <div className="grid gap-4 lg:grid-cols-3">
        {c.surfaces.items.map((s, i) => (
          <Reveal key={s.title} delay={i * 90} className="flex flex-col overflow-hidden rounded-[28px] border border-border bg-background">
            <div className="p-7">
              <span className="chip">{s.tag}</span>
              <h3 className="t-card mt-4 text-2xl">{s.title}</h3>
              <p className="mt-2.5 leading-relaxed text-ink-2">{s.body}</p>
            </div>
            <div className="mt-auto flex h-72 items-start justify-center overflow-hidden bg-ink/[0.045] px-6 pt-6">
              {i === 0 && (
                <div className="w-[210px]">
                  <ProductMock id="koncept" />
                </div>
              )}
              {i === 1 && <MockBibliotek rows={4} className="w-[130%] max-w-none origin-top-left translate-x-[12%] scale-90" />}
              {i === 2 && (
                <div className="w-[190px] rounded-t-[26px] bg-espresso p-1.5 pb-0 [container-type:inline-size]">
                  <SceneStage venue="source" mode="read" beat={0} tags={home.modulation.readTags} alt="Trådmodell av ett referensklipp, så som Världsmotorn läser det" className="rounded-t-[20px]" />
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
      <SampleNote className="mt-4 text-right" />
    </Section>

    <Section>
      <SectionHead heading={c.modulesHeading} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {c.features.map((f, i) => (
          <Reveal key={f.slug} delay={(i % 3) * 80} className={cn(i < 2 ? "lg:col-span-3" : "lg:col-span-2")}>
            <Link to={`/plattformen/${f.slug}`} className="group surface flex h-full flex-col p-7 transition-shadow hover:shadow-soft">
              <span className="flex items-center justify-between">
                <span className="font-mono text-xs text-ink-3">0{i + 1}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border transition-all group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </span>
              <h3 className="t-card mt-6 text-2xl">{f.nav.label}</h3>
              <p className="mt-2 leading-relaxed text-ink-2">{f.nav.blurb}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-3">{f.hero.lede}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>

    <Section dark>
      <SectionHead heading={c.principles} />
      <ul className="grid gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10 sm:grid-cols-2">
        {c.principles.items.map((p, i) => (
          <Reveal as="li" key={p.title} delay={(i % 2) * 80} className="bg-espresso p-7 sm:p-9">
            <span className="font-mono text-xs text-glow">0{i + 1}</span>
            <h3 className="t-card mt-3 text-xl sm:text-2xl">{p.title}</h3>
            <p className="mt-2.5 leading-relaxed text-paper/65">{p.body}</p>
          </Reveal>
        ))}
      </ul>
    </Section>

    <Section tight>
      <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <h2 className="t-section text-[2rem] sm:text-5xl">{c.faq.title}</h2>
        <FaqList items={c.faq.items} />
      </div>
    </Section>
    <Closing />
  </Layout>
);

export default Platform;
