import { Link, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Layout from "@/components/Layout";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Closing from "@/components/site/Closing";
import FaqList from "@/components/site/FaqList";
import { Check, Section } from "@/components/site/ui";
import { comparePages } from "@/content/compare";
import NotFound from "@/pages/NotFound";

const Compare = () => {
  const { slug } = useParams();
  const c = comparePages.find((x) => x.slug === slug);
  if (!c) return <NotFound />;
  const crumbs = [{ name: c.nav.label, to: `/jamfor/${c.slug}` }];
  const others = comparePages.filter((x) => x.slug !== c.slug);

  return (
    <Layout>
      <Seo seo={c.seo} faq={c.faq} crumbs={crumbs} />
      <PageHero hero={c.hero} crumbs={crumbs} />

      <Section paper tight>
        <Reveal className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left">
            <thead>
              <tr>
                <th scope="col" className="w-[22%] pb-4">
                  <span className="sr-only">Vad jämförs</span>
                </th>
                <th scope="col" className="px-5 pb-4 pt-5 font-display text-xl font-semibold">{c.them}</th>
                <th scope="col" className="rounded-t-3xl bg-ink px-5 pb-4 pt-5 font-display text-xl font-semibold text-paper">LeTrend</th>
              </tr>
            </thead>
            <tbody>
              {c.rows.map((r, i) => (
                <tr key={r.label}>
                  <th scope="row" className="border-t border-border py-5 pr-4 align-top text-sm font-medium text-ink-3">{r.label}</th>
                  <td className="border-t border-border px-5 py-5 align-top leading-relaxed text-ink-2">{r.them}</td>
                  <td
                    className={
                      "bg-ink px-5 py-5 align-top font-medium leading-relaxed text-paper" +
                      (i > 0 ? " border-t border-white/10" : "") +
                      (i === c.rows.length - 1 ? " rounded-b-3xl pb-7" : "")
                    }
                  >
                    {r.us}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </Section>

      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal className="surface p-7 sm:p-9">
            <h2 className="t-card text-2xl">{c.whenThem.title}</h2>
            <ul className="mt-6 space-y-3.5">
              {c.whenThem.items.map((i) => (
                <li key={i} className="flex gap-3 text-ink-2">
                  <Check className="mt-1 text-ink-3" /> {i}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100} className="on-dark rounded-[28px] bg-espresso p-7 text-paper sm:p-9">
            <h2 className="t-card text-2xl">{c.whenUs.title}</h2>
            <ul className="mt-6 space-y-3.5">
              {c.whenUs.items.map((i) => (
                <li key={i} className="flex gap-3 text-paper/80">
                  <Check className="mt-1 text-glow" /> {i}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section paper tight>
        <Reveal className="mx-auto max-w-3xl text-center">
          {c.cost.eyebrow && <p className="eyebrow mb-5">{c.cost.eyebrow}</p>}
          <h2 className="t-section text-3xl sm:text-5xl">{c.cost.title}</h2>
          {c.cost.body && <p className="lede mt-6">{c.cost.body}</p>}
        </Reveal>
      </Section>

      <Section tight>
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <h2 className="t-section text-[2rem] sm:text-4xl">Vanliga frågor</h2>
          <FaqList items={c.faq} />
        </div>
      </Section>

      <Section tight paper>
        <p className="eyebrow mb-6">Fler jämförelser</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {others.map((o) => (
            <Link key={o.slug} to={`/jamfor/${o.slug}`} className="group flex items-start justify-between gap-4 rounded-3xl border border-border bg-background p-6 transition-colors hover:border-ink/30">
              <span>
                <span className="block font-display text-xl font-semibold">{o.nav.label}</span>
                <span className="mt-1 block text-sm text-ink-3">{o.nav.blurb}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-3 group-hover:text-ink" />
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

export default Compare;
