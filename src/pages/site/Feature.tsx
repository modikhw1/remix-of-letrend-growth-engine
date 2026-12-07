import { Link, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Layout from "@/components/Layout";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Closing from "@/components/site/Closing";
import FaqList from "@/components/site/FaqList";
import { Check, Section } from "@/components/site/ui";
import ProductMock, { SampleNote } from "@/components/product/mocks";
import { platform } from "@/content/platform";
import { cn } from "@/lib/utils";
import NotFound from "@/pages/NotFound";

const Feature = () => {
  const { slug } = useParams();
  const f = platform.features.find((x) => x.slug === slug);
  if (!f) return <NotFound />;
  const wide = f.mock === "bibliotek" || f.mock === "plan";
  const others = platform.features.filter((x) => x.slug !== f.slug);

  return (
    <Layout>
      <Seo
        seo={f.seo}
        faq={f.faq}
        crumbs={[
          { name: "Plattformen", to: "/plattformen" },
          { name: f.nav.label, to: `/plattformen/${f.slug}` },
        ]}
      />
      <PageHero
        hero={f.hero}
        crumbs={[
          { name: "Plattformen", to: "/plattformen" },
          { name: f.nav.label, to: `/plattformen/${f.slug}` },
        ]}
        aside={
          <div className="flex flex-col items-center rounded-[32px] bg-ink/[0.045] p-6 sm:p-10">
            <div className={cn("w-full", wide ? "max-w-xl" : "max-w-[270px]")}>
              <ProductMock id={f.mock} />
            </div>
            <SampleNote className="mt-5" />
          </div>
        }
      />

      <Section paper>
        <div className="grid gap-4 lg:grid-cols-3">
          {f.sections.map((s, i) => (
            <Reveal key={s.title} delay={i * 90} className="rounded-[28px] border border-border bg-background p-7 sm:p-8">
              <span className="font-mono text-xs text-glow">0{i + 1}</span>
              <h2 className="t-card mt-3 text-2xl">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-ink-2">{s.body}</p>
              {s.bullets && (
                <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5 text-sm text-ink-2">
                      <Check className="mt-0.5 text-sage" /> {b}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tight>
        <div className="on-dark grid gap-8 rounded-[32px] bg-espresso p-8 text-paper sm:p-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 className="t-section text-3xl sm:text-4xl">{f.replaces.title}</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {f.replaces.items.map((r) => (
              <Reveal as="li" key={r} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-paper/75 line-through decoration-glow/70 decoration-2">
                {r}
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <Section tight>
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <h2 className="t-section text-[2rem] sm:text-4xl">Frågor om {f.nav.label.toLowerCase()}</h2>
          <FaqList items={f.faq} />
        </div>
      </Section>

      <Section tight paper>
        <p className="eyebrow mb-6">Resten av plattformen</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((o) => (
            <Link key={o.slug} to={`/plattformen/${o.slug}`} className="group flex items-start justify-between gap-4 rounded-3xl border border-border bg-background p-5 transition-colors hover:border-ink/30">
              <span>
                <span className="block font-display text-lg font-semibold">{o.nav.label}</span>
                <span className="mt-1 block text-sm leading-snug text-ink-3">{o.nav.blurb}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-3 transition-colors group-hover:text-ink" />
            </Link>
          ))}
        </div>
      </Section>
      <div className="bg-paper pt-3 sm:pt-4">
        <Closing />
      </div>
    </Layout>
  );
};

export default Feature;
