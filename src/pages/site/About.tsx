import Layout from "@/components/Layout";
import Seo from "@/components/site/Seo";
import { organizationLd } from "@/components/site/organizationLd";
import PageHero from "@/components/site/PageHero";
import { Photo } from "@/components/site/Print";
import { photos } from "@/content/media";
import Reveal from "@/components/site/Reveal";
import Closing from "@/components/site/Closing";
import { Section, SectionHead } from "@/components/site/ui";
import { about as c } from "@/content/about";

const About = () => (
  <Layout>
    <Seo seo={c.seo} crumbs={[{ name: "Om oss", to: "/om-oss" }]} jsonLd={[organizationLd]} />
    <PageHero
      hero={c.hero}
      aside={
        <div className="relative mx-auto w-full max-w-lg pb-14">
          <Photo src={photos.teamKvall} alt="Unga personer runt ett bord med en dator, sedda genom ett fönster på kvällen" ratio="aspect-[4/3]" tilt={-2} tape className="w-[86%]" />
          <Photo src={photos.studioOrange} alt="En skärm med ett klipp i ett redigeringsprogram, mot en orange vägg" ratio="aspect-[4/5]" tilt={5} delay={120} className="absolute bottom-0 right-0 w-[36%]" />
        </div>
      }
    />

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
            <h3 className="t-card mt-3 text-2xl">{b.title}</h3>
            <p className="mt-2.5 leading-relaxed text-ink-2">{b.body}</p>
          </Reveal>
        ))}
      </div>
    </Section>

    <Section dark>
      <SectionHead heading={c.team} />
      <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <dl>
          {c.team.roles.map((r) => (
            <div key={r.title} className="grid gap-2 border-t border-white/15 py-6 sm:grid-cols-[12rem_1fr] sm:gap-8">
              <dt className="t-card text-2xl">{r.title}</dt>
              <dd className="leading-relaxed text-paper/65">{r.body}</dd>
            </div>
          ))}
        </dl>
        <Photo src={photos.teamPizza} alt="Tre unga personer skrattar och äter pizza framför en svart tavla med lappar" ratio="aspect-[4/5]" tilt={2.5} tape className="mx-auto w-full max-w-sm" />
      </div>
    </Section>
    <div>
      <div>
        <Closing />
      </div>
    </div>
  </Layout>
);

export default About;
