import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Layout from "@/components/Layout";
import Seo from "@/components/site/Seo";
import Reveal from "@/components/site/Reveal";
import FaqList from "@/components/site/FaqList";
import { Check, Section, SectionHead } from "@/components/site/ui";
import { getStarted as c } from "@/content/getStarted";
import { site } from "@/content/site";
import { Sticker } from "@/components/site/Print";
import { cutouts } from "@/content/media";
import { API_URL } from "@/config";

const field =
  "mt-1.5 w-full rounded-2xl border border-border bg-background px-4 py-3 text-base text-ink placeholder:text-ink-3/70 focus:border-ink focus:outline-none focus:ring-2 focus:ring-glow/40";

const GetStarted = () => {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("sending");
    const form = e.currentTarget;
    const value = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement).value;
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: value("name"), company: value("business"), email: value("email"), message: value("message") }),
      });
      setState(res.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  };

  return (
    <Layout>
      <Seo seo={c.seo} faq={c.faq.items} crumbs={[{ name: "Kom igång", to: "/kom-igang" }]} />

      <section className="pb-16 pt-10 sm:pb-24 sm:pt-16">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <p className="eyebrow mb-5">{c.hero.eyebrow}</p>
            <h1 className="t-display text-[2.6rem] sm:text-6xl">{c.hero.title}</h1>
            <p className="lede mt-6 max-w-lg">{c.hero.lede}</p>

            <div className="mt-10 rounded-2xl border border-border bg-paper p-7">
              <h2 className="t-card text-xl">{c.call.title}</h2>
              <ul className="mt-5 space-y-3.5">
                {c.call.items.map((i) => (
                  <li key={i} className="flex gap-3 text-ink-2">
                    <Check className="mt-1 text-sage" /> {i}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-6 text-sm text-ink-2">{site.trust.join(" · ")}</p>
            <Sticker src={cutouts.team} alt="Tre unga personer skrattar, en av dem håller en pizzabit" tilt={-2} className="mt-10 hidden w-[78%] max-w-sm lg:block" />
          </div>

          <Reveal delay={100}>
            {state === "sent" ? (
              <div role="status" className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-border bg-paper p-10 text-center">
                <CheckCircle2 className="h-12 w-12 text-sage" aria-hidden />
                <h2 className="t-section mt-5 text-3xl">{c.form.thanksTitle}</h2>
                <p className="mt-3 max-w-sm text-ink-2">{c.form.thanksBody}</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-paper p-7 shadow-soft sm:p-9">
                <div className="grid gap-5">
                  <label className="block text-sm font-medium">
                    {c.form.nameLabel}
                    <input name="name" required autoComplete="name" placeholder={c.form.namePlaceholder} className={field} />
                  </label>
                  <label className="block text-sm font-medium">
                    {c.form.businessLabel}
                    <input name="business" required autoComplete="organization" placeholder={c.form.businessPlaceholder} className={field} />
                  </label>
                  <label className="block text-sm font-medium">
                    {c.form.emailLabel}
                    <input name="email" type="email" required autoComplete="email" placeholder={c.form.emailPlaceholder} className={field} />
                  </label>
                  <label className="block text-sm font-medium">
                    {c.form.messageLabel}
                    <textarea name="message" rows={4} placeholder={c.form.messagePlaceholder} className={field} />
                  </label>
                </div>
                <button
                  type="submit"
                  disabled={state === "sending"}
                  className="mt-7 flex h-13 w-full items-center justify-center rounded-full bg-ink py-4 text-base font-medium text-paper transition-colors hover:bg-espresso-2 disabled:opacity-60"
                >
                  {state === "sending" ? c.form.sending : c.form.submit}
                </button>
                {state === "error" && (
                  <p role="alert" className="mt-4 rounded-2xl bg-glow/10 p-3 text-sm text-[hsl(14_80%_34%)]">
                    {c.form.error}
                  </p>
                )}
                <p className="mt-4 text-center text-xs text-ink-3">{c.form.note}</p>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      <Section paper tight>
        <SectionHead heading={c.after} />
        <ol className="grid gap-4 md:grid-cols-3">
          {c.after.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 80} className="rounded-2xl border border-border bg-background p-7">
              <h3 className="t-card mt-3 text-xl">{s.title}</h3>
              <p className="mt-2.5 leading-relaxed text-ink-2">{s.body}</p>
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
    </Layout>
  );
};

export default GetStarted;
