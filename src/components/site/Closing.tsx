import { site } from "@/content/site";
import { photos } from "@/content/media";
import { ButtonLink } from "./ui";
import { Photo } from "./Print";

interface ClosingProps {
  title?: string;
  body?: string;
}

/** Avslutande band med huvud-CTA. Återanvänds på alla sidor. */
const Closing = ({ title = site.closing.title, body = site.closing.body }: ClosingProps) => (
  <section className="on-dark overflow-hidden border-t border-white/10 bg-espresso text-paper">
    <div className="wrap grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
      <div>
        <h2 className="t-display text-4xl sm:text-6xl">{title}</h2>
        <p className="lede mt-6 max-w-xl">{body}</p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <ButtonLink cta={site.cta.primary} variant="glow" size="lg" />
          <ButtonLink cta={site.cta.secondary} variant="outline-light" size="lg" />
        </div>
        <p className="mt-7 text-sm text-paper/60">{site.trust.join(" · ")}</p>
      </div>
      <Photo
        src={photos.barSkratt}
        alt="Två personer skrattar, lutade över en bardisk"
        ratio="aspect-[5/4]"
        tilt={2.5}
        tape
        className="mx-auto w-full max-w-md lg:max-w-none"
      />
    </div>
  </section>
);

export default Closing;
