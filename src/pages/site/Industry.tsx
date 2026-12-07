import { Link, useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Closing from "@/components/site/Closing";
import FaqList from "@/components/site/FaqList";
import { LaneBadge, Section, SectionHead } from "@/components/site/ui";
import { MockPlan, SampleNote } from "@/components/product/mocks";
import SceneStage from "@/components/viz/SceneStage";
import { Photo, Print } from "@/components/site/Print";
import { photos } from "@/content/media";
import type { VenueId } from "@/components/viz/scene/engine";
import { industryPages } from "@/content/industries";
import { home } from "@/content/home";
import { demo } from "@/content/demo";
import NotFound from "@/pages/NotFound";

const venueFor: Record<string, VenueId | null> = { restauranger: "grill", kafeer: "kafe", barer: "bar", kedjor: null };
const photoFor: Record<string, { src: string; alt: string }> = {
  restauranger: { src: photos.kokSkratt, alt: "Kockar skrattar i ett restaurangkök" },
  kafeer: { src: photos.baristorKram, alt: "Två baristor kramas bakom disken på ett kafé" },
  barer: { src: photos.barSkratt, alt: "Två personer skrattar, lutade över en bardisk" },
  kedjor: { src: photos.kockar, alt: "Två kockar arbetar sida vid sida" },
};

const Industry = () => {
  const { slug } = useParams();
  const c = industryPages.find((x) => x.slug === slug);
  if (!c) return <NotFound />;
  const crumbs = [{ name: c.nav.label, to: `/for/${c.slug}` }];
  const venue = venueFor[c.slug];
  const m = home.modulation;
  const others = industryPages.filter((x) => x.slug !== c.slug);

  return (
    <Layout>
      <Seo seo={c.seo} faq={c.faq} crumbs={crumbs} />
      <PageHero
        hero={c.hero}
        crumbs={crumbs}
        aside={
          venue ? (
            <div className="relative mx-auto w-full max-w-md pb-10">
              <Photo {...photoFor[c.slug]} ratio="aspect-[4/5]" tilt={-2} tape className="w-[72%]" />
              <Print tilt={4} delay={120} className="absolute bottom-0 right-0 w-[42%] [container-type:inline-size]">
                <SceneStage venue={venue} beat={0} subtitle={m.scripts[0]?.subtitles[0]} alt={`Lågpoly-scen: konceptet ${m.conceptTitle} spelat i en lokal som er`} className="rounded-none" />
              </Print>
            </div>
          ) : (
            <div className="relative pb-8">
              <Photo {...photoFor[c.slug]} ratio="aspect-[3/2]" tilt={-1.5} tape className="w-[80%]" />
              <div className="relative -mt-16 ml-auto w-[88%]">
                <MockPlan />
              </div>
              <SampleNote className="mt-3 text-right" />
            </div>
          )
        }
      />

      <Section paper>
        <SectionHead heading={c.pains} />
        <div className="grid gap-4 md:grid-cols-3">
          {c.pains.items.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className="rounded-2xl border border-border bg-background p-7">
              <h3 className="t-card mt-3 text-xl">{p.title}</h3>
              <p className="mt-2.5 leading-relaxed text-ink-2">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead heading={c.formats} />
        <div className="grid gap-4 sm:grid-cols-2">
          {c.formats.items.map((f, i) => (
            <Reveal key={f.title} delay={(i % 2) * 80} className="surface p-7">
              <LaneBadge lane={f.lane} label={demo.laneNames[f.lane]} />
              <h3 className="t-card mt-4 text-2xl">{f.title}</h3>
              <p className="mt-2.5 leading-relaxed text-ink-2">{f.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section dark>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHead heading={c.week} className="mb-0 sm:mb-0" />
          <ol className="divide-y divide-white/10 border-y border-white/10">
            {c.week.steps.map((s, i) => (
              <Reveal as="li" key={s} delay={i * 60} className="grid grid-cols-[2.5rem_1fr] items-baseline py-5">
                <span className="t-card text-xl text-honey">{i + 1}</span>
                <span className="text-lg leading-relaxed text-paper/85">{s}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      <Section tight>
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <h2 className="t-section text-[2rem] sm:text-4xl">Vanliga frågor</h2>
          <FaqList items={c.faq} />
        </div>
      </Section>

      <Section tight paper>
        <p className="eyebrow mb-6">För andra verksamheter</p>
        <div className="grid gap-3 sm:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} to={`/for/${o.slug}`} className="group flex items-start justify-between gap-4 rounded-2xl border border-border bg-background p-6 transition-colors hover:border-ink/30">
              <span>
                <span className="block font-display text-xl font-semibold">{o.nav.label}</span>
                <span className="mt-1 block text-sm text-ink-3">{o.nav.blurb}</span>
              </span>
            </Link>
          ))}
        </div>
      </Section>
      <div>
        <Closing />
      </div>
    </Layout>
  );
};

export default Industry;
