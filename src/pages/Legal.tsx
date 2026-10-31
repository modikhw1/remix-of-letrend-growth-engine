import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { privacy, terms, type Lang, type LegalDoc } from "@/data/legal";

// /villkor och /integritetspolicy öppnas på svenska, /terms och /privacy på engelska.
const docs = { terms, privacy };
const otherDoc = { terms: { sv: "/integritetspolicy", en: "/privacy" }, privacy: { sv: "/villkor", en: "/terms" } };
const otherLabel = { terms: { sv: "Integritetspolicy", en: "Privacy Policy" }, privacy: { sv: "Användarvillkor", en: "Terms of Service" } };

const Legal = ({ doc, defaultLang }: { doc: keyof typeof docs; defaultLang: Lang }) => {
  const [lang, setLang] = useState<Lang>(defaultLang);
  const content: LegalDoc = docs[doc][lang];

  return (
    <Layout>
      <section className="border-b-2 border-foreground bg-background py-16 md:py-24">
        <div className="container max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">{content.updated}</p>
            <div className="flex overflow-hidden rounded-full border-2 border-foreground text-sm font-bold" role="group" aria-label="Language">
              {(["sv", "en"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`px-4 py-1.5 transition-colors ${lang === l ? "bg-foreground text-background" : "bg-background"}`}
                >
                  {l === "sv" ? "Svenska" : "English"}
                </button>
              ))}
            </div>
          </div>

          <h1 className="mt-8 text-4xl font-black md:text-6xl">{content.title}</h1>
          <p className="mt-6 text-lg text-foreground/80">{content.intro}</p>

          <div className="mt-10 space-y-8">
            {content.sections.map((section, i) => (
              <div key={i}>
                {section.heading && <h2 className="text-2xl font-black">{section.heading}</h2>}
                {section.paragraphs.map((p, j) => (
                  <p key={j} className="mt-3 text-foreground/80">{p}</p>
                ))}
                {section.list && (
                  <ul className="mt-3 list-disc space-y-2 pl-6 text-foreground/80">
                    {section.list.map((item, k) => <li key={k}>{item}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <p className="mt-12 text-sm">
            <Link to={otherDoc[doc][lang]} className="font-bold underline underline-offset-4">{otherLabel[doc][lang]}</Link>
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Legal;
