import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import Seo from "@/components/site/Seo";
import { organizationLd } from "@/components/site/organizationLd";
import { CutButton, CutLetters, CutTag, CutWords, Divider, Label, PU, Scissors, Tape } from "@/components/pasteup/Cut";
import { home } from "@/content/home";
import { homePasteup as c } from "@/content/homePasteup";
import { pricing } from "@/content/pricing";
import { photos } from "@/content/media";
import { SITE_URL } from "@/config";
import grain from "@/assets/pasteup/grain.jpg";
import fiber from "@/assets/pasteup/fiber.png";
import strip1 from "@/assets/pasteup/strip-1.png";
import strip2 from "@/assets/pasteup/strip-2.png";
import "@/styles/pasteup.css";

// Startsidan i klippboksstil: blå botten, bokstäver på egna lappar, tejpade foton.

const bg = (src: string): CSSProperties => ({ backgroundImage: `url(${src})` });

const Logo = () => (
  <Link to="/" aria-label="LeTrend, till startsidan" className="pu-logo" style={{ textDecoration: "none", display: "flex" }}>
    <CutLetters text="LETREND" size={25} palette={[PU.yellow, PU.paper, PU.ink, PU.paper]} salt={4} />
  </Link>
);

// ─── Hjälten ─────────────────────────────────────────────────────────────────

const FACT_ICONS = [
  <path key="a" d="M3 7h11v10H3zM14 10l7-3v10l-7-3" />,
  <>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c1-5 4-7 8-7s7 2 8 7" />
  </>,
  <>
    <rect x="7" y="2" width="10" height="20" rx="2" />
    <path d="M11 18h2" />
  </>,
];

const Stage = () => (
  <div className="pu-stagewrap">
    <div className="pu-stage">
      <div className="pu-layer" data-depth="6">
        <div className="pu-paper pu-ppr" style={{ left: 56, top: 78, width: 470, height: 560, rotate: "-6deg", backgroundColor: PU.paper, animationDelay: ".15s" }} />
      </div>
      <div className="pu-layer" data-depth="10">
        <div className="pu-paper pu-ppr" style={{ left: 258, top: 44, width: 430, height: 520, rotate: "5.5deg", backgroundColor: PU.pink, animationDelay: ".3s" }} />
      </div>
      <div className="pu-layer" data-depth="18">
        <div className="pu-print pu-ppr" style={{ left: 118, top: 112, width: 450, height: 312, rotate: "-3deg", "--dx": "-260px", "--dy": "-60px", "--spin": "-12deg", animationDelay: ".75s" } as CSSProperties}>
          <div className="pu-ph" role="img" aria-label="Kockar lagar mat över öppen låga i ett restaurangkök" style={bg(photos.kokEld)} />
          <Tape n={0} stick style={{ top: -12, left: "calc(50% - 56px)", rotate: "-4deg", width: 112, height: 27, animationDelay: "1.37s" }} />
        </div>
      </div>
      <div className="pu-layer" data-depth="24">
        <div className="pu-print pu-ppr" style={{ left: 64, top: 404, width: 300, height: 214, rotate: "-6deg", "--dx": "-180px", "--dy": "260px", "--spin": "10deg", animationDelay: "1.1s" } as CSSProperties}>
          <div className="pu-ph" role="img" aria-label="Två baristor pratar vid en kafédisk" style={bg(photos.baristorPratar)} />
          <Tape n={1} stick style={{ top: -11, left: 22, rotate: "-8deg", animationDelay: "1.72s" }} />
        </div>
      </div>
      <div className="pu-layer" data-depth="28">
        <div className="pu-print pu-ppr" style={{ left: 432, top: 300, width: 232, height: 322, rotate: "5deg", "--dx": "260px", "--dy": "220px", "--spin": "-12deg", animationDelay: "1.45s" } as CSSProperties}>
          <div className="pu-ph" role="img" aria-label="En hand håller en mobil och filmar tallrikar på ett bord" style={bg(photos.filmarMat)} />
          <Tape n={2} stick style={{ top: 6, right: -34, rotate: "42deg", animationDelay: "2.07s" }} />
        </div>
      </div>
      <div className="pu-layer" data-depth="36">
        <div className="pu-stamp" style={{ left: 588, top: 96, rotate: "9deg" }}>
          <div className="pu-ph" role="img" aria-label="En leende barista, som ett frimärke" style={{ ...bg(photos.baristaLer), position: "relative", height: 124 }} />
          <svg aria-hidden="true" viewBox="0 0 150 110">
            <circle cx="46" cy="55" r="38" />
            <circle cx="46" cy="55" r="29" />
            <path d="M92 36c10 6 18 6 28 0s18-6 28 0M92 50c10 6 18 6 28 0s18-6 28 0M92 64c10 6 18 6 28 0s18-6 28 0M92 78c10 6 18 6 28 0s18-6 28 0" />
          </svg>
        </div>
      </div>
    </div>
  </div>
);

const Hero = () => {
  const ref = useRef<HTMLElement | null>(null);

  // Lagren följer muspekaren en aning. Bara med mus, och inte om besökaren bett om mindre rörelse.
  useEffect(() => {
    const hero = ref.current;
    if (!hero || !matchMedia("(pointer:fine)").matches || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const layers = [...hero.querySelectorAll<HTMLElement>(".pu-layer")];
    let raf = 0;
    let tx = 0;
    let ty = 0;
    const apply = () => {
      raf = 0;
      for (const l of layers) {
        const d = Number(l.dataset.depth) || 0;
        l.style.transform = `translate3d(${(tx * d).toFixed(2)}px, ${(ty * d).toFixed(2)}px, 0)`;
      }
    };
    const move = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const leave = () => {
      tx = ty = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  const h = c.hero;
  return (
    <section ref={ref} className="pu-hero">
      <div className="pu-glow" aria-hidden="true" />

      <header className="pu-nav">
        <Logo />
        <nav aria-label="Huvudmeny" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 30px" }}>
          {c.nav.map((l) => (
            <Link key={l.to} className="pu-navlink" to={l.to}>
              {l.label}
            </Link>
          ))}
          <CutButton to={c.cta.to} size="sm" tilt={-3}>
            + {c.cta.label}
          </CutButton>
        </nav>
      </header>

      <div className="pu-hero-grid">
        <div className="pu-copy">
          <p className="pu-eyebrow pu-rise" style={{ "--d": ".05s" } as CSSProperties}>
            <b className="pu-chip" style={{ fontSize: 13 }}>
              {h.chip}
            </b>
            <span>{h.eyebrow}</span>
            <span className="pu-rule" />
          </p>
          <h1 style={{ margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
            <span className="pu-hl">
              <CutLetters text={h.cut} size={56} spoken={`${h.cutSpoken} `} />
            </span>
            <span className="pu-serif pu-rise" style={{ "--d": ".95s" } as CSSProperties}>
              {h.rest}{" "}
              <span className="pu-uline">
                {h.last}.
                <svg aria-hidden="true" viewBox="0 0 300 24" preserveAspectRatio="none">
                  <path d="M4 16c60-9 130-12 190-7 36 3 66 5 102-2" />
                </svg>
              </span>
            </span>
          </h1>
          <p className="pu-lead pu-rise" style={{ "--d": "1.1s" } as CSSProperties}>
            {h.lead}
          </p>
          <div className="pu-rise" style={{ "--d": "1.25s", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "20px 30px" } as CSSProperties}>
            <CutButton to={c.cta.to} size="lg" arrow>
              {c.cta.label}
            </CutButton>
            <Link className="pu-ghostlink" to={h.secondary.to}>
              {h.secondary.label}
            </Link>
          </div>
          <ul className="pu-facts pu-rise" style={{ "--d": "1.4s" } as CSSProperties}>
            {h.facts.map((f, i) => (
              <li key={f}>
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  {FACT_ICONS[i % FACT_ICONS.length]}
                </svg>
                {f}
              </li>
            ))}
          </ul>
        </div>
        <Stage />
      </div>

      <div className="pu-marquee" aria-hidden="true">
        <div className="pu-track">
          {[0, 1, 2, 3].flatMap((r) =>
            h.marquee.map((m) => (
              <span key={`${r}-${m}`}>
                {m}
                <Scissors />
              </span>
            )),
          )}
        </div>
      </div>
    </section>
  );
};

// ─── Sektioner ───────────────────────────────────────────────────────────────

const Why = () => {
  const shots = [
    { src: photos.kokSkratt, w: 380, ratio: "380/253", tilt: -3, label: -2, tape: { top: -11, left: "calc(50% - 60px)", rotate: "-4deg" } },
    { src: photos.baristaKeps, w: 230, ratio: "230/345", tilt: 2.5, label: 3, tape: { top: -11, left: "calc(50% - 48px)", rotate: "5deg" } },
    { src: photos.barSkratt, w: 340, ratio: "340/227", tilt: -1.5, label: -4, tape: { top: -10, left: 26, rotate: "-7deg" } },
  ];
  return (
    <section className="pu-sec pu-center" style={{ gap: 64, paddingBottom: 120 }}>
      <div className="pu-head">
        <h2 className="pu-h2">
          <CutWords text={c.why.title} />
        </h2>
        <p className="pu-sub">{c.why.body}</p>
      </div>
      <div className="pu-figs">
        {shots.map((s, i) => {
          const p = c.why.photos[i];
          return (
            <figure key={p.chip} className="pu-fig" style={{ rotate: `${s.tilt}deg` }}>
              <div style={{ width: s.w, aspectRatio: s.ratio }}>
                <div className="pu-prt" style={{ position: "absolute", inset: 0 }}>
                  <div className="pu-ph pu-rag2" role="img" aria-label={p.alt} style={bg(s.src)} />
                </div>
                <Tape n={i} style={s.tape} />
              </div>
              <figcaption>
                <Label chip={p.chip} text={p.text} tilt={s.label} />
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
};

interface CardProps {
  title: string;
  body: string;
  color?: string;
  rag?: "pu-rag" | "pu-rag2" | "pu-rag3";
  tilt: number;
  children: ReactNode;
}

const DetailCard = ({ title, body, color = PU.paper, rag = "pu-rag", tilt, children }: CardProps) => (
  <div className="pu-card pu-prt" style={{ flex: "1 1 440px", rotate: `${tilt}deg` }}>
    <div className={`pu-ppr ${rag}`} style={{ backgroundColor: color, padding: "34px 34px 32px" }}>
      <div className="pu-deco" aria-hidden="true">
        {children}
      </div>
      <h2>{title}</h2>
      <p>{body}</p>
    </div>
  </div>
);

const Ideas = () => (
  <section className="pu-sec">
    <div className="pu-cards" style={{ gap: "44px 40px" }}>
      <DetailCard title={c.ideas.title} body={c.ideas.body} tilt={-1}>
        <Label chip={c.ideas.labels[0].chip} text={c.ideas.labels[0].text} tilt={-2} />
        <Label chip={c.ideas.labels[1].chip} text={c.ideas.labels[1].text} tilt={3} />
      </DetailCard>
      <DetailCard title={c.series.title} body={c.series.body} color={PU.yellow} rag="pu-rag2" tilt={1.2}>
        <CutLetters text={c.series.deco} size={38} palette={[PU.red, PU.paper, PU.ink]} salt={8} />
        <CutTag bg={PU.pink} size={36} face={1} pad="6px 12px 4px" tilt={4} edge={2}>
          1
        </CutTag>
        <CutTag bg={PU.paper} size={36} face={1} pad="6px 12px 4px" tilt={-3} edge={1}>
          2
        </CutTag>
        <CutTag bg={PU.red} size={36} face={1} pad="6px 12px 4px" tilt={5} edge={3}>
          3
        </CutTag>
      </DetailCard>
    </div>
  </section>
);

const How = () => (
  <section className="pu-sec">
    <div className="pu-head">
      <h2 className="pu-h2">
        <CutWords text={c.how.title} />
      </h2>
    </div>
    <div className="pu-cards">
      {c.how.steps.map((s, i) => (
        <div key={s.title} className="pu-card pu-prt" style={{ flex: "1 1 300px", rotate: `${[-1.5, 1, -0.8][i]}deg` }}>
          <div className="pu-ppr pu-rag" style={{ backgroundColor: PU.paper, padding: "46px 30px 34px", gap: 16 }}>
            <span className="pu-cut pu-e2" aria-hidden="true" style={{ width: 48, height: 60, rotate: "-5deg" }}>
              <i style={{ backgroundColor: [PU.pink, PU.yellow, PU.red][i], color: i === 2 ? "#fff" : PU.ink, fontFamily: "'Anton'", fontSize: 46 }}>{i + 1}</i>
            </span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </div>
          <Tape n={i} style={{ top: -11, left: "calc(50% - 48px)", rotate: i === 2 ? "-3deg" : "3deg" }} />
        </div>
      ))}
    </div>
  </section>
);

const People = () => (
  <section className="pu-sec">
    <div className="pu-cards" style={{ gap: "44px 40px" }}>
      <DetailCard title={c.able.title} body={c.able.body} color={PU.pink} rag="pu-rag3" tilt={0.8}>
        <span style={{ display: "inline-flex", alignItems: "center" }}>
          <span className="pu-cut pu-e2" style={{ width: 40, height: 50, rotate: "-5deg", zIndex: 1 }}>
            <i style={{ backgroundColor: PU.yellow, color: PU.ink, font: "400 38px/1 'Anton',sans-serif" }}>1</i>
          </span>
          <span style={{ marginLeft: -3 }}>
            <CutTag tilt={3} edge={1} pad="7px 11px 6px 12px">
              {c.able.tags[0]}
            </CutTag>
          </span>
        </span>
        <CutTag bg={PU.paper} tilt={-3}>
          {c.able.tags[1]}
        </CutTag>
      </DetailCard>
      <DetailCard title={c.human.title} body={c.human.body} tilt={-1.3}>
        <span className="pu-cut" style={{ width: 44, height: 44, borderRadius: "50%", display: "grid", placeItems: "center", background: PU.red, color: "#fff" }}>
          <svg viewBox="0 0 16 16" style={{ width: 20, height: 20, fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round" }}>
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </span>
        <CutTag bg="#c9cede" color="#4a5270" tilt={-3} pad="11px 12px 10px 13px">
          {c.human.crossed}
        </CutTag>
        <Label chip={c.human.label.chip} text={c.human.label.text} tilt={3} />
      </DetailCard>
    </div>
  </section>
);

const Compare = () => {
  // De två fasta paketen. Det tredje prissätts i offert och nämns i raden under.
  const plans = pricing.plans.filter((p) => p.price);
  return (
    <section className="pu-sec pu-center">
      <div className="pu-head">
        <h2 className="pu-h2">
          <CutWords text={c.compare.title} />
        </h2>
        <p className="pu-sub">{c.compare.body}</p>
      </div>
      <div className="pu-cards" style={{ justifyContent: "center", gap: "44px 48px", width: "100%" }}>
        {plans.map((p, i) => (
          <div key={p.name} className="pu-card pu-prt" style={{ flex: "1 1 360px", maxWidth: 520, rotate: `${i ? 1.2 : -1.2}deg` }}>
            <div className={`pu-ppr ${i ? "pu-rag3" : "pu-rag"}`} style={{ backgroundColor: i ? PU.yellow : PU.paper, padding: "40px 36px 38px", gap: 22, textAlign: "left" }}>
              <div>
                <CutTag bg={i ? PU.red : PU.ink} size={30} face={1} pad="8px 14px 6px">
                  {p.name.toUpperCase()}
                </CutTag>
              </div>
              <div className="pu-price">
                <b>{p.price}</b>
                <span>{p.unit}</span>
              </div>
              <p>{p.tagline}</p>
              <ul className="pu-list">
                {p.features.slice(0, 3).map((f) => (
                  <li key={f}>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: "auto", paddingTop: 8 }}>
                <CutButton to={c.compare.plansCta.to}>+ {c.compare.plansCta.label}</CutButton>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="pu-sub" style={{ fontSize: 16 }}>
        {c.compare.note}
      </p>
    </section>
  );
};

const Final = () => (
  <section className="pu-sec" style={{ paddingTop: 40, paddingBottom: 120 }}>
    <div className="pu-prt" style={{ rotate: "-1deg" }}>
      <div className="pu-ppr pu-rag2" style={{ backgroundColor: PU.red, padding: "72px 40px", display: "flex", flexDirection: "column", alignItems: "center", gap: 30, textAlign: "center" }}>
        <h2 className="pu-big" style={{ margin: 0 }}>
          <CutLetters text={c.final.title} spoken={c.final.spoken} size={52} palette={[PU.paper, PU.yellow, PU.ink, PU.pink]} salt={6} />
        </h2>
        <p className="pu-sub" style={{ color: "#fff", maxWidth: 560 }}>
          {c.final.body}
        </p>
        <CutButton to={c.cta.to} size="lg" arrow>
          {c.cta.label}
        </CutButton>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="pu-footer">
    <Logo />
    <nav aria-label="Sidfot">
      {c.footer.map((l) => (
        <Link key={l.to} to={l.to}>
          {l.label}
        </Link>
      ))}
    </nav>
    <small>© {new Date().getFullYear()} LeTrend</small>
  </footer>
);

const Home = () => (
  <div
    className="pg"
    style={
      {
        "--pu-grain": `url(${grain})`,
        "--pu-fiber": `url(${fiber})`,
        "--pu-strip-1": `url(${strip1})`,
        "--pu-strip-2": `url(${strip2})`,
      } as CSSProperties
    }
  >
    <Seo
      seo={home.seo}
      jsonLd={[
        organizationLd,
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "LeTrend",
          url: SITE_URL,
          inLanguage: "sv-SE",
          publisher: { "@id": `${SITE_URL}/#organisation` },
        },
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "TikTok-marknadsföring för restauranger, kaféer och barer",
          serviceType: "TikTok-marknadsföring",
          provider: { "@id": `${SITE_URL}/#organisation` },
          areaServed: "SE",
          description: home.seo.description,
        },
      ]}
    />
    <main id="innehall">
      <Hero />
      <Divider />
      <Why />
      <Divider />
      <Ideas />
      <Divider />
      <How />
      <Divider />
      <People />
      <Divider />
      <Compare />
      <Final />
    </main>
    <Footer />
  </div>
);

export default Home;
