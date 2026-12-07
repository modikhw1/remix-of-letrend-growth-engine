import Layout from "@/components/Layout";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Closing from "@/components/site/Closing";
import FaqList from "@/components/site/FaqList";
import { Check, Section, SectionHead } from "@/components/site/ui";
import { X } from "lucide-react";
import { Print } from "@/components/site/Print";
import ClipFrame from "@/components/viz/ClipFrame";
import { clips, images } from "@/content/media";
import { home } from "@/content/home";
import { originality as c } from "@/content/originality";

const slug = (i: number) => `avsnitt-${i + 1}`;

const Originality = () => (
  <Layout>
    <Seo seo={c.seo} faq={c.faq.items} crumbs={[{ name: "Originalitet", to: "/originalitet" }]} />
    <PageHero
      hero={c.hero}
      aside={
        <div className="mx-auto grid w-full max-w-md grid-cols-2 items-start gap-5">
          <div className="[container-type:inline-size]">
            <Print tilt={-2.5} tape>
              <ClipFrame src={clips.bar.video} poster={clips.bar.poster} alt={`${home.modulation.source.label}: ${home.modulation.source.caption}`} />
            </Print>
            <p className="mt-4 text-sm font-semibold">{home.modulation.modes.source}</p>
            <p className="text-xs text-ink-3">{home.modulation.source.credit}</p>
          </div>
          <div className="mt-[18%]">
            <Print tilt={3} delay={120}>
              <img src={images.renderKafe3} alt="Samma scen som lågpoly-rendering i ett kafé: två bakom disken vinkar" className="pixelated block aspect-[9/16] w-full object-cover" />
            </Print>
            <p className="mt-4 text-sm font-semibold">{home.modulation.modes.yours}</p>
          </div>
        </div>
      }
    />

    <section className="border-t border-border bg-paper py-16 sm:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[14rem_1fr] lg:gap-20">
        <nav aria-label="Innehåll" className="hidden lg:block">
          <ol className="sticky top-24 space-y-3 border-l border-border pl-5 text-sm">
            {c.essay.map((e, i) => (
              <li key={e.title}>
                <a href={`#${slug(i)}`} className="text-ink-3 transition-colors hover:text-ink">
                  {e.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="max-w-2xl">
          {c.essay.map((e, i) => (
            <Reveal as="section" key={e.title} className="mb-14 scroll-mt-24 last:mb-0">
              <h2 id={slug(i)} className="t-section scroll-mt-24 text-3xl sm:text-4xl">
                {e.title}
              </h2>
              {e.paragraphs.map((p) => (
                <p key={p.slice(0, 32)} className="mt-5 text-lg leading-[1.75] text-ink-2">
                  {p}
                </p>
              ))}
            </Reveal>
          ))}
        </article>
      </div>
    </section>

    <Section dark>
      <Reveal as="blockquote" className="mx-auto max-w-4xl text-center">
        <p className="t-display text-3xl sm:text-5xl">{c.pullQuote}</p>
      </Reveal>
    </Section>

    <Section>
      <SectionHead heading={c.principles} />
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {c.principles.items.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 70} className="surface p-7">
            <h3 className="t-card mt-3 text-xl">{p.title}</h3>
            <p className="mt-2.5 leading-relaxed text-ink-2">{p.body}</p>
          </Reveal>
        ))}
      </ol>
    </Section>

    <Section paper tight>
      <div className="grid gap-4 md:grid-cols-2">
        <Reveal className="rounded-2xl border border-border bg-background p-7 sm:p-9">
          <h2 className="t-card text-2xl">{c.lines.doTitle}</h2>
          <ul className="mt-6 space-y-3.5">
            {c.lines.doItems.map((i) => (
              <li key={i} className="flex gap-3 text-ink-2">
                <Check className="mt-1 text-sage" /> {i}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100} className="rounded-2xl border border-border bg-background p-7 sm:p-9">
          <h2 className="t-card text-2xl">{c.lines.dontTitle}</h2>
          <ul className="mt-6 space-y-3.5">
            {c.lines.dontItems.map((i) => (
              <li key={i} className="flex gap-3 text-ink-2">
                <X className="mt-1 h-4 w-4 shrink-0 text-glow" aria-hidden /> {i}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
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

export default Originality;
