import Layout from "@/components/Layout";
import Seo from "@/components/site/Seo";
import { organizationLd } from "@/components/site/organizationLd";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Closing from "@/components/site/Closing";
import { Section, SectionHead } from "@/components/site/ui";
import { about as c } from "@/content/about";

const About = () => (
  <Layout>
    <Seo seo={c.seo} crumbs={[{ name: "Om oss", to: "/om-oss" }]} jsonLd={[organizationLd]} />
    <PageHero hero={c.hero} />

    <Section paper>
      <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <h2 className="t-section text-3xl sm:text-5xl">{c.story.title}</h2>
        <div className="max-w-2xl">
          {c.story.paragraphs.map((p) => (
            <Reveal as="p" key={p.slice(0, 32)} className="mb-5 text-lg leading-[1.75] text-ink-2 last:mb-0">
              {p}
            </Reveal>
          ))}
        </div>
      </div>
    </Section>

    <Section>
      <SectionHead heading={c.beliefs} />
      <div className="grid gap-4 sm:grid-cols-2">
        {c.beliefs.items.map((b, i) => (
          <Reveal key={b.title} delay={(i % 2) * 80} className="surface p-7 sm:p-9">
            <span className="font-mono text-xs text-glow">0{i + 1}</span>
            <h3 className="t-card mt-3 text-2xl">{b.title}</h3>
            <p className="mt-2.5 leading-relaxed text-ink-2">{b.body}</p>
          </Reveal>
        ))}
      </div>
    </Section>

    <Section dark>
      <SectionHead heading={c.team} />
      <div className="grid gap-4 md:grid-cols-3">
        {c.team.roles.map((r, i) => (
          <Reveal key={r.title} delay={i * 80} className="surface-dark p-7">
            <h3 className="t-card text-2xl">{r.title}</h3>
            <p className="mt-3 leading-relaxed text-paper/65">{r.body}</p>
          </Reveal>
        ))}
      </div>
    </Section>
    <div className="bg-espresso pt-3 sm:pt-4">
      <div className="[&>section>div]:bg-espresso-2">
        <Closing />
      </div>
    </div>
  </Layout>
);

export default About;
