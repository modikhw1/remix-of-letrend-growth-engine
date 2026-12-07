import Layout from "@/components/Layout";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Closing from "@/components/site/Closing";
import { LaneBadge, Section } from "@/components/site/ui";
import { examples as c } from "@/content/examples";
import { exampleImages } from "@/content/exampleImages";
import { demo } from "@/content/demo";

const Examples = () => (
  <Layout>
    <Seo seo={c.seo} crumbs={[{ name: "Exempel", to: "/exempel" }]} />
    <PageHero hero={c.hero}>
      <p className="mt-8 max-w-xl rounded-2xl border border-honey/60 bg-honey/15 p-4 text-sm leading-relaxed text-ink">{c.disclaimer}</p>
    </PageHero>

    {c.businesses.map((b, n) => (
      <Section key={b.id} id={b.id} paper={n % 2 === 0} className="scroll-mt-16">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <Reveal className="relative overflow-hidden rounded-[28px]">
            <img src={exampleImages[b.id]?.src} alt={exampleImages[b.id]?.alt ?? b.name} loading="lazy" className="aspect-[16/10] h-full w-full object-cover" />
            <span className="absolute left-5 top-5 rounded-full bg-paper/90 px-3 py-1 font-mono text-[0.625rem] font-medium uppercase tracking-[0.1em] text-ink">
              Exempel · inte kund
            </span>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow mb-4">
              {b.type} · {b.city}
            </p>
            <h2 className="t-section text-4xl sm:text-5xl">{b.name}</h2>
            <p className="lede mt-5">{b.intro}</p>
            <h3 className="mono-label mb-3 mt-8 text-ink-3">Förutsättningar (våra antaganden)</h3>
            <ul className="flex flex-wrap gap-2">
              {b.conditions.map((x) => (
                <li key={x} className="chip !whitespace-normal !rounded-2xl !py-1.5">{x}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {b.concepts.map((k, i) => (
            <Reveal key={k.title} delay={i * 90} className={`flex flex-col rounded-[28px] border border-border p-7 ${n % 2 === 0 ? "bg-background" : "bg-paper"}`}>
              <div className="flex items-center justify-between gap-3">
                <LaneBadge lane={k.lane} label={demo.laneNames[k.lane]} />
                <span className="truncate font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ink-3">{k.origin}</span>
              </div>
              <h3 className="t-card mt-5 text-2xl">{k.title}</h3>
              <p className="mt-2.5 leading-relaxed text-ink-2">{k.premise}</p>
              <p className="mt-4 border-l-2 border-glow pl-4 text-sm leading-relaxed text-ink-2">
                <span className="mono-label mb-1 block text-ink-3">Anpassat</span>
                {k.adapted}
              </p>
              <ol className="mt-6 space-y-2 border-t border-border pt-5">
                {k.scenes.map((s, j) => (
                  <li key={s} className="grid grid-cols-[1.5rem_1fr] text-sm leading-snug text-ink-2">
                    <span className="font-mono text-xs text-ink-3">{j + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </Reveal>
          ))}
        </div>
      </Section>
    ))}

    <Closing title={c.closing.title} body={c.closing.body} />
  </Layout>
);

export default Examples;
