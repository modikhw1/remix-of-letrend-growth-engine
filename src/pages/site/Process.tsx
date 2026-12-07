import Layout from "@/components/Layout";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Closing from "@/components/site/Closing";
import FaqList from "@/components/site/FaqList";
import { Check, Section, SectionHead } from "@/components/site/ui";
import ProductMock, { MockPlan, SampleNote } from "@/components/product/mocks";
import { howItWorks as c } from "@/content/process";
import SceneStage from "@/components/viz/SceneStage";
import { home } from "@/content/home";
import { cn } from "@/lib/utils";

const Process = () => (
  <Layout>
    <Seo seo={c.seo} faq={c.faq.items} crumbs={[{ name: "Så funkar det", to: "/sa-funkar-det" }]} />
    <PageHero
      hero={c.hero}
      aside={
        <div>
          <MockPlan />
          <SampleNote className="mt-3 text-right" />
        </div>
      }
    />

    <Section paper>
      <SectionHead heading={c.roles} />
      <div className="grid gap-4 md:grid-cols-2">
        <Reveal className="rounded-[28px] border border-border bg-background p-7 sm:p-9">
          <h3 className="t-card text-2xl">{c.roles.you.title}</h3>
          <ul className="mt-6 space-y-3.5">
            {c.roles.you.items.map((i) => (
              <li key={i} className="flex gap-3 text-ink-2">
                <Check className="mt-1 text-sage" /> {i}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100} className="on-dark rounded-[28px] bg-espresso p-7 text-paper sm:p-9">
          <h3 className="t-card text-2xl">{c.roles.we.title}</h3>
          <ul className="mt-6 space-y-3.5">
            {c.roles.we.items.map((i) => (
              <li key={i} className="flex gap-3 text-paper/75">
                <Check className="mt-1 text-glow" /> {i}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>

    <Section>
      <SectionHead heading={c.phases} />
      <ol className="grid gap-5">
        {c.phases.steps.map((s, i) => {
          const wide = s.mock === "bibliotek" || s.mock === "plan";
          return (
            <Reveal as="li" key={s.title} className="surface grid items-center gap-8 overflow-hidden p-6 sm:p-10 lg:grid-cols-2 lg:gap-14">
              <div className={cn(i % 2 === 1 && "lg:order-2")}>
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-mono text-xs text-paper">0{i + 1}</span>
                  <span className="chip">{s.who}</span>
                </div>
                <h3 className="t-section mt-5 text-3xl sm:text-4xl">{s.title}</h3>
                <p className="mt-4 leading-relaxed text-ink-2">{s.body}</p>
                <p className="mt-5 border-l-2 border-glow pl-4 text-sm leading-relaxed text-ink-3">{s.detail}</p>
              </div>
              {i === 1 ? (
                // Steget där klippet läses: trådmodellen från labbet i stället för en skärmbild.
                <div className="flex flex-col items-center rounded-[24px] bg-espresso p-5 sm:p-8 lg:order-1">
                  <div className="w-full max-w-[230px] rounded-[26px] border border-white/10 bg-black/30 p-1.5 [container-type:inline-size]">
                    <SceneStage venue="source" mode="read" beat={0} tags={home.modulation.readTags} alt="Trådmodell av ett referensklipp med etiketter för personer, disk, produkt och slag" className="rounded-[20px]" />
                  </div>
                  <p className="mt-4 max-w-[230px] text-center text-xs text-paper/50">{home.modulation.labNote}</p>
                </div>
              ) : (
                s.mock && (
                  <div className={cn("flex justify-center rounded-[24px] bg-ink/[0.045] p-5 sm:p-8", i % 2 === 1 && "lg:order-1")}>
                    <div className={cn("w-full", wide ? "max-w-lg" : "max-w-[250px]")}>
                      <ProductMock id={s.mock} />
                    </div>
                  </div>
                )
              )}
            </Reveal>
          );
        })}
      </ol>
    </Section>

    <Section dark>
      <SectionHead heading={c.week} />
      <ol className="divide-y divide-white/10 border-y border-white/10">
        {c.week.days.map((d, i) => (
          <Reveal as="li" key={d.day + i} delay={i * 60} className="grid gap-2 py-5 sm:grid-cols-[9rem_1fr_auto] sm:items-baseline sm:gap-8">
            <span className="font-display text-xl font-semibold">{d.day}</span>
            <span className="leading-relaxed text-paper/75">{d.what}</span>
            <span className="chip w-fit">{d.who}</span>
          </Reveal>
        ))}
      </ol>
    </Section>

    <Section>
      <SectionHead heading={c.onboarding} />
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {c.onboarding.steps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 80} className="surface p-6">
            <span className="font-mono text-xs text-glow">0{i + 1}</span>
            <h3 className="t-card mt-3 text-xl">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{s.body}</p>
          </Reveal>
        ))}
      </ol>
    </Section>

    <Section tight paper>
      <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <h2 className="t-section text-[2rem] sm:text-5xl">{c.faq.title}</h2>
        <FaqList items={c.faq.items} />
      </div>
    </Section>
    <div className="bg-paper pt-3 sm:pt-4">
      <Closing />
    </div>
  </Layout>
);

export default Process;
