import Layout from "@/components/Layout";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import Closing from "@/components/site/Closing";
import FaqList from "@/components/site/FaqList";
import { faqPage as c } from "@/content/faq";

const id = (i: number) => `grupp-${i + 1}`;

const FaqPage = () => (
  <Layout>
    <Seo seo={c.seo} faq={c.groups.flatMap((g) => g.items)} crumbs={[{ name: "Frågor", to: "/fragor" }]} />
    <PageHero hero={c.hero} />
    <section className="border-t border-border bg-paper py-16 sm:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[14rem_1fr] lg:gap-20">
        <nav aria-label="Grupper" className="hidden lg:block">
          <ol className="sticky top-24 space-y-3 border-l border-border pl-5 text-sm">
            {c.groups.map((g, i) => (
              <li key={g.title}>
                <a href={`#${id(i)}`} className="text-ink-3 transition-colors hover:text-ink">
                  {g.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-3xl space-y-16">
          {c.groups.map((g, i) => (
            <section key={g.title} aria-labelledby={id(i)}>
              <h2 id={id(i)} className="t-section mb-6 scroll-mt-24 text-3xl sm:text-4xl">
                {g.title}
              </h2>
              <FaqList items={g.items} />
            </section>
          ))}
        </div>
      </div>
    </section>
    <div className="bg-paper pt-3 sm:pt-4">
      <Closing />
    </div>
  </Layout>
);

export default FaqPage;
