import Layout from "@/components/Layout";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Closing from "@/components/site/Closing";
import FaqList from "@/components/site/FaqList";
import { LaneBadge, Section, SectionHead } from "@/components/site/ui";
import { MockBibliotek, SampleNote } from "@/components/product/mocks";
import TrendLanes from "@/components/viz/TrendLanes";
import { engine as c } from "@/content/engine";

const Engine = () => (
  <Layout>
    <Seo seo={c.seo} faq={c.faq.items} crumbs={[{ name: "Världsmotorn", to: "/varldsmotorn" }]} />
    <PageHero dark hero={c.hero} aside={<TrendLanes viz={c.viz} dark />} />

    <Section>
      <SectionHead heading={c.problem} />
      <div className="grid gap-4 md:grid-cols-3">
        {c.problem.points.map((p, i) => (
          <Reveal key={p.title} delay={i * 80} className="surface p-7">
            <span className="font-mono text-xs text-ink-3">0{i + 1}</span>
            <h3 className="t-card mt-3 text-xl">{p.title}</h3>
            <p className="mt-2.5 leading-relaxed text-ink-2">{p.body}</p>
          </Reveal>
        ))}
      </div>
    </Section>

    <Section paper>
      <SectionHead heading={c.how} />
      <ol className="grid gap-px overflow-hidden rounded-[28px] border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {c.how.steps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 80} className="bg-paper p-7">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-mono text-xs text-paper">0{i + 1}</span>
            <h3 className="t-card mt-5 text-xl">{s.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-2">{s.body}</p>
          </Reveal>
        ))}
      </ol>
    </Section>

    <Section>
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="min-w-0">
          <SectionHead heading={c.reading} className="mb-8 sm:mb-10" />
          <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {c.reading.fields.map((f) => (
              <Reveal key={f.title}>
                <dt className="flex items-center gap-2 font-semibold">
                  <span className="h-1.5 w-1.5 rounded-full bg-glow" />
                  {f.title}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-2">{f.body}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <Reveal delay={120} className="lg:sticky lg:top-24">
          <MockBibliotek rows={7} />
          <SampleNote className="mt-3 text-right" />
        </Reveal>
      </div>
    </Section>

    <Section dark>
      <SectionHead heading={c.fit} />
      <div className="grid gap-4 md:grid-cols-3">
        {c.fit.lanes.map((l, i) => (
          <Reveal key={l.id} delay={i * 90} className="surface-dark p-7">
            <LaneBadge lane={l.id} label={l.name} className="bg-white/10 text-paper" />
            <h3 className="t-card mt-5 text-3xl">{l.name}</h3>
            <p className="mt-3 leading-relaxed text-paper/65">{l.body}</p>
          </Reveal>
        ))}
      </div>
    </Section>

    <Section>
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHead heading={c.limits} className="mb-0 sm:mb-0" />
        <ul className="divide-y divide-border border-y border-border">
          {c.limits.items.map((l) => (
            <Reveal as="li" key={l.title} className="py-5">
              <h3 className="t-card text-lg">{l.title}</h3>
              <p className="mt-1.5 leading-relaxed text-ink-2">{l.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>

    <Section tight paper>
      <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <h2 className="t-section text-[2rem] sm:text-5xl">{c.faq.title}</h2>
        <FaqList items={c.faq.items} />
      </div>
    </Section>
    <div className="bg-paper pt-3 sm:pt-4">
      <Closing />
    </div>
  </Layout>
);

export default Engine;
