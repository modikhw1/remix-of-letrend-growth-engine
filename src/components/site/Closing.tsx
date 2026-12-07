import { site } from "@/content/site";
import { ButtonLink } from "./ui";
import Reveal from "./Reveal";

interface ClosingProps {
  title?: string;
  body?: string;
}

/** Avslutande band med huvud-CTA. Återanvänds på alla sidor. */
const Closing = ({ title = site.closing.title, body = site.closing.body }: ClosingProps) => (
  <section className="px-3 pb-3 sm:px-4 sm:pb-4">
    <div className="on-dark grain relative overflow-hidden rounded-[32px] bg-espresso px-6 py-20 text-paper sm:px-12 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(closest-side, hsl(var(--glow) / 0.55), transparent)" }}
      />
      <Reveal className="relative mx-auto max-w-3xl text-center">
        <h2 className="t-display text-4xl sm:text-6xl">{title}</h2>
        <p className="lede mx-auto mt-6 max-w-xl">{body}</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink cta={site.cta.primary} variant="glow" size="lg" />
          <ButtonLink cta={site.cta.secondary} variant="outline-light" size="lg" arrow={false} />
        </div>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-paper/55">
          {site.trust.map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-glow" />
              {t}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);

export default Closing;
