import Layout from "@/components/Layout";
import Seo from "@/components/site/Seo";
import Reveal from "@/components/site/Reveal";
import Closing from "@/components/site/Closing";
import FaqList from "@/components/site/FaqList";
import CompareTable from "@/components/site/CompareTable";
import { ButtonLink, Check, Section, SectionHead } from "@/components/site/ui";
import { pricing as c } from "@/content/pricing";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const Pricing = () => (
  <Layout>
    <Seo seo={c.seo} faq={c.faq.items} crumbs={[{ name: "Priser", to: "/priser" }]} />

    <section className="pb-10 pt-10 sm:pt-16">
      <div className="wrap">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">{c.hero.eyebrow}</p>
          <h1 className="t-display text-[2.6rem] sm:text-6xl">{c.hero.title}</h1>
          <p className="lede mt-6 max-w-xl">{c.hero.lede}</p>
        </div>

        <ul className="mt-14 border-t-2 border-ink">
          {c.plans.map((p) => (
            <li key={p.name} className={cn("grid gap-x-10 gap-y-6 border-b border-ink/15 py-9 lg:grid-cols-[1fr_1.15fr_15rem] lg:py-11", p.highlight && "relative bg-paper px-5 shadow-[6px_7px_0_0_hsl(var(--foreground))] ring-2 ring-ink sm:px-8 lg:-mx-8")}>
              <div>
                <h2 className="t-card text-4xl">
                  {p.name}
                  {p.badge && <span className="hand ml-3 inline-block -rotate-2 text-[1.5rem] text-glow">{p.badge}</span>}
                </h2>
                <p className="mt-2 text-lg leading-snug text-ink">{p.tagline}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-2">{p.forWho}</p>
              </div>
              <ul className="space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 text-[0.9375rem] text-ink-2">
                    <Check className="mt-1 text-sage" /> {f}
                  </li>
                ))}
              </ul>
              <div className="lg:text-right">
                {p.price ? (
                  <>
                    <p>
                      {p.pricePrefix && <span className="mr-2 text-base text-ink-3">{p.pricePrefix}</span>}
                      <span className="font-display text-5xl font-semibold tracking-[-0.035em]">{p.price}</span>
                    </p>
                    <p className="mt-1 text-sm text-ink-3">{p.unit}</p>
                  </>
                ) : (
                  <p className="font-display text-3xl font-semibold tracking-[-0.03em]">{p.unit}</p>
                )}
                <ButtonLink cta={site.cta.primary} variant={p.highlight ? "glow" : "ghost"} className="mt-5" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <Section tight>
      <Reveal className="surface grid gap-8 p-7 sm:p-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <h2 className="t-section text-3xl sm:text-4xl">{c.included.title}</h2>
        <ul className="grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
          {c.included.items.map((i) => (
            <li key={i} className="flex gap-3 text-ink-2">
              <Check className="mt-1 text-sage" /> {i}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>

    <Section dark>
      <SectionHead heading={c.why} />
      <div className="grid gap-4 md:grid-cols-3">
        {c.why.points.map((p, i) => (
          <Reveal key={p.title} delay={i * 80} className="surface-dark p-7">
            <h3 className="t-card mt-3 text-xl">{p.title}</h3>
            <p className="mt-2.5 leading-relaxed text-paper/65">{p.body}</p>
          </Reveal>
        ))}
      </div>
    </Section>

    <Section>
      <SectionHead heading={c.compare} />
      <Reveal>
        <CompareTable table={c.compare.table} />
      </Reveal>
    </Section>

    <Section paper tight>
      <SectionHead heading={c.terms} />
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {c.terms.items.map((t, i) => (
          <Reveal as="li" key={t.title} delay={i * 70} className="rounded-2xl border border-border bg-background p-6">
            <h3 className="t-card mt-3 text-lg">{t.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{t.body}</p>
          </Reveal>
        ))}
      </ol>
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

export default Pricing;
