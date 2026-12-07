import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Closing from "@/components/site/Closing";
import FaqList from "@/components/site/FaqList";
import { Section, SectionHead } from "@/components/site/ui";
import ProductMock, { MockBibliotek, MockNu, SampleNote } from "@/components/product/mocks";
import { PhoneFrame } from "@/components/product/frames";
import ClipFrame from "@/components/viz/ClipFrame";
import { clips } from "@/content/media";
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
          <div className="absolute -bottom-2 left-0 w-[40%] max-w-[200px]">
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
          <Reveal key={s.title} delay={i * 90} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-background">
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
                <div className="w-[190px] border border-honey/60 bg-espresso p-1 [container-type:inline-size]">
                  <ClipFrame src={clips.bar.read} alt={`${home.modulation.modes.read}: ${home.modulation.readTags.join(", ")}`} tags={home.modulation.readTags} />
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
              <h3 className="t-card text-2xl underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-glow">{f.nav.label}</h3>
              <p className="mt-2 leading-relaxed text-ink-2">{f.nav.blurb}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-3">{f.hero.lede}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>

    <Section dark>
      <SectionHead heading={c.principles} />
      <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
        {c.principles.items.map((p, i) => (
          <Reveal as="li" key={p.title} delay={(i % 2) * 80} className="bg-espresso p-7 sm:p-9">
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
