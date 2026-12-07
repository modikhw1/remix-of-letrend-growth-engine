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
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-5">{c.hero.eyebrow}</p>
          <h1 className="t-display text-[2.6rem] sm:text-6xl">{c.hero.title}</h1>
          <p className="lede mx-auto mt-6 max-w-xl">{c.hero.lede}</p>
        </div>

        <div className="mt-14 grid items-stretch gap-4 lg:grid-cols-3">
          {c.plans.map((p, i) => (
            <Reveal
              key={p.name}
              delay={i * 90}
              className={cn(
                "relative flex flex-col rounded-[32px] border p-8",
                p.highlight ? "on-dark border-ink bg-espresso text-paper shadow-lift lg:-my-3 lg:py-11" : "border-border bg-paper",
              )}
            >
              <div className="flex items-center justify-between">
                <h2 className="t-card text-3xl">{p.name}</h2>
                {p.badge && <span className="rounded-full bg-glow px-3 py-1 text-xs font-semibold text-ink">{p.badge}</span>}
              </div>
              <p className={cn("mt-2 leading-snug", p.highlight ? "text-paper/65" : "text-ink-2")}>{p.tagline}</p>
              <div className="mt-8 flex min-h-[5.75rem] flex-col justify-end">
                {p.price ? (
                  <>
                    <p className="flex items-baseline gap-2">
                      {p.pricePrefix && <span className={cn("text-base", p.highlight ? "text-paper/60" : "text-ink-3")}>{p.pricePrefix}</span>}
                      <span className="font-display text-5xl font-semibold tracking-[-0.035em] sm:text-6xl">{p.price}</span>
                    </p>
                    <p className={cn("mt-1 text-sm", p.highlight ? "text-paper/50" : "text-ink-3")}>{p.unit}</p>
                  </>
                ) : (
                  <>
                    <p className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{p.unit}</p>
                    <p className={cn("mt-1 text-sm", p.highlight ? "text-paper/50" : "text-ink-3")}>Efter samtalet</p>
                  </>
                )}
              </div>
              <p className={cn("mt-6 rounded-2xl p-4 text-sm leading-relaxed", p.highlight ? "bg-white/[0.06] text-paper/75" : "bg-ink/[0.04] text-ink-2")}>{p.forWho}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className={cn("flex gap-3 text-[0.9375rem]", p.highlight ? "text-paper/85" : "text-ink-2")}>
                    <Check className={cn("mt-1", p.highlight ? "text-glow" : "text-sage")} /> {f}
                  </li>
                ))}
              </ul>
              <ButtonLink cta={site.cta.primary} variant={p.highlight ? "glow" : "ghost"} className="mt-8 w-full" />
            </Reveal>
          ))}
        </div>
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
            <span className="font-mono text-xs text-glow">0{i + 1}</span>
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
          <Reveal as="li" key={t.title} delay={i * 70} className="rounded-[24px] border border-border bg-background p-6">
            <span className="font-mono text-xs text-ink-3">0{i + 1}</span>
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
