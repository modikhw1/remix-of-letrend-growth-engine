/**
 * Typer för all text på sajten.
 * Varje sida har en egen fil i src/content/ som exporterar ett objekt av rätt typ.
 * Komponenterna läser bara härifrån: ändra text i content-filerna, inte i komponenterna.
 */

// ─── Byggstenar ───────────────────────────────────────────────────────────────

/** title: högst 60 tecken. description: 120–155 tecken. */
export interface Seo {
  title: string;
  description: string;
}

export interface Cta {
  label: string;
  /** Intern sökväg, t.ex. "/kom-igang". */
  to: string;
}

export interface Hero {
  /** Kort rad ovanför rubriken, 2–5 ord. */
  eyebrow: string;
  /** H1. Högst ~9 ord. */
  title: string;
  /** 1–2 meningar. */
  lede: string;
  primary?: Cta;
  secondary?: Cta;
}

export interface Heading {
  eyebrow?: string;
  title: string;
  body?: string;
}

export interface Item {
  title: string;
  body: string;
}

export interface Faq {
  q: string;
  a: string;
}

/** Fack: vad det tar att använda ett klipp hos en kund. */
export type Lane = "som-det-ar" | "anpassa" | "bygg-om";

/** Vilken produktskärm som visas bredvid texten. */
export type MockId = "nu" | "koncept" | "plan" | "resultat" | "bibliotek";

export interface CompareTable {
  /** Kolumnrubriker, t.ex. ["Contentbyrå", "Frilansare", "Göra själv", "LeTrend"]. */
  columns: string[];
  /** Index för LeTrend-kolumnen. */
  highlight: number;
  rows: { label: string; values: string[] }[];
  footnote?: string;
}

// ─── Globalt ─────────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  /** En rad, högst ~8 ord. */
  blurb: string;
  to: string;
}

export interface SiteContent {
  /** Standardbeskrivning för sidor utan egen. */
  description: string;
  cta: { primary: Cta; secondary: Cta };
  /** Tre korta trygghetsrader, t.ex. "Ingen bindningstid". */
  trust: string[];
  nav: {
    groups: { label: string; items: NavItem[] }[];
    /** Länkar utan meny. */
    links: Cta[];
  };
  footer: {
    blurb: string;
    location: string;
    email: string;
    columns: { title: string; links: Cta[] }[];
  };
  /** Avslutande band som återanvänds på undersidor. */
  closing: { title: string; body: string };
}

// ─── Startsidan ──────────────────────────────────────────────────────────────

export interface HomeContent {
  seo: Seo;
  hero: Hero & { chips: string[] };
  /** Rullande rad under hjälten: korta trendnotiser, 8–10 st. */
  ticker: { label: string; items: string[] };
  /** Vad LeTrend är, i klartext. Tre delar: motorn, content managern, appen. */
  what: Heading & { pillars: Item[] };
  engine: Heading & { points: Item[]; cta: Cta };
  /**
   * Samma koncept, flera lokaler. Texten runt 3D-scenen.
   * Scenen har alltid två personer vid en disk och en rekvisita, i fyra slag.
   */
  modulation: Heading & {
    conceptTitle: string;
    /** Referensklippet idén kommer ifrån (en annan verksamhet i ett annat land). */
    source: { label: string; caption: string };
    /** Etiketter för de tre lägena: referensen, läsningen, er version. */
    modes: { source: string; read: string; yours: string };
    /** Det som läses ut ur referensen, 4–5 korta etiketter som ritas i scenen. */
    readTags: string[];
    venues: { id: "kafe" | "bar" | "grill"; label: string; caption: string; prop: string }[];
    /** Fyra slag: Krok, Upplägg, Vändning, Poäng. */
    beats: { label: string; body: string }[];
    /** Två manus för samma scen. subtitles: en rad per slag (fyra). */
    scripts: { id: string; label: string; subtitles: string[] }[];
    venueLabel: string;
    scriptLabel: string;
    labNote: string;
    cta: Cta;
  };
  how: Heading & {
    steps: { title: string; body: string; who: string; mock: MockId }[];
    cta: Cta;
  };
  /** Varför det är billigare: vad en byrå tar betalt för, och vad ni gör själva. */
  cost: Heading & {
    agency: { label: string; parts: { label: string; note: string; weight: number }[] };
    letrend: { label: string; parts: { label: string; note: string; weight: number; yours?: boolean }[] };
    footnote: string;
  };
  compare: Heading & { table: CompareTable; cta: Cta };
  examples: Heading & { cta: Cta };
  originality: Heading & { cta: Cta };
  pricing: Heading & { cta: Cta };
  faq: { title: string; items: Faq[]; cta: Cta };
  final: { title: string; body: string };
}

// ─── Så funkar det ───────────────────────────────────────────────────────────

export interface ProcessContent {
  seo: Seo;
  hero: Hero;
  roles: Heading & {
    you: { title: string; items: string[] };
    we: { title: string; items: string[] };
  };
  /** Sex steg från trend till uppföljning. */
  phases: Heading & {
    steps: { title: string; body: string; who: string; detail: string; mock?: MockId }[];
  };
  /** En vanlig vecka. */
  week: Heading & { days: { day: string; what: string; who: string }[] };
  onboarding: Heading & { steps: Item[] };
  faq: { title: string; items: Faq[] };
}

// ─── Världsmotorn ────────────────────────────────────────────────────────────

export interface EngineContent {
  seo: Seo;
  hero: Hero;
  /** Varför tidpunkten avgör. */
  problem: Heading & { points: Item[] };
  /** Texter till diagrammet där en trend rör sig mellan marknader. */
  viz: {
    title: string;
    /** Fem marknader uppifrån och ned, Sverige sist. */
    markets: string[];
    caughtLabel: string;
    lateLabel: string;
    axisLabel: string;
    disclaimer: string;
  };
  /** Fyra steg: fångar, läser, matchar, människa godkänner. */
  how: Heading & { steps: Item[] };
  /** Vad som läses ut ur ett klipp. */
  reading: Heading & { fields: Item[] };
  /** Passform: de tre facken. */
  fit: Heading & { lanes: { id: Lane; name: string; body: string }[] };
  /** Vad motorn inte gör. Ärligt. */
  limits: Heading & { items: Item[] };
  faq: { title: string; items: Faq[] };
}

// ─── Originalitet ────────────────────────────────────────────────────────────

export interface OriginalityContent {
  seo: Seo;
  hero: Hero;
  /** Löpande text, 4–6 avsnitt med 1–3 stycken var. */
  essay: { title: string; paragraphs: string[] }[];
  principles: Heading & { items: Item[] };
  /** Två listor: det vi gör och det vi inte gör. */
  lines: { doTitle: string; doItems: string[]; dontTitle: string; dontItems: string[] };
  pullQuote: string;
  faq: { title: string; items: Faq[] };
}

// ─── Plattformen ─────────────────────────────────────────────────────────────

export interface FeaturePage {
  slug: "planen" | "koncept" | "inspelning" | "uppfoljning" | "content-manager";
  seo: Seo;
  nav: { label: string; blurb: string };
  hero: Hero;
  mock: MockId;
  /** Tre avsnitt. */
  sections: { title: string; body: string; bullets?: string[] }[];
  /** En rad om vad det här ersätter i vardagen. */
  replaces: { title: string; items: string[] };
  faq: Faq[];
}

export interface PlatformContent {
  seo: Seo;
  hero: Hero;
  /** Tre ytor: er sida i mobilen, content managerns studio, motorn. */
  surfaces: Heading & { items: (Item & { tag: string })[] };
  modulesHeading: Heading;
  principles: Heading & { items: Item[] };
  faq: { title: string; items: Faq[] };
  features: FeaturePage[];
}

// ─── Priser ──────────────────────────────────────────────────────────────────

export interface Plan {
  name: string;
  /** Siffra som text, t.ex. "8 900". Tom sträng om priset ges i offert. */
  price: string;
  /** T.ex. "kr/mån exkl. moms". */
  unit: string;
  pricePrefix?: string;
  tagline: string;
  forWho: string;
  features: string[];
  highlight?: boolean;
  badge?: string;
}

export interface PricingContent {
  seo: Seo;
  hero: Hero;
  plans: Plan[];
  included: { title: string; items: string[] };
  /** Varför priset blir lägre. */
  why: Heading & { points: Item[] };
  compare: Heading & { table: CompareTable };
  /** Så går betalningen till: offert, kort, månadsvis. */
  terms: Heading & { items: Item[] };
  faq: { title: string; items: Faq[] };
}

// ─── Jämförelser ─────────────────────────────────────────────────────────────

export interface ComparePage {
  slug: "contentbyra" | "gora-sjalv" | "ugc-kreatorer";
  seo: Seo;
  nav: { label: string; blurb: string };
  hero: Hero;
  /** Namnet på alternativet, t.ex. "Contentbyrå". */
  them: string;
  rows: { label: string; them: string; us: string }[];
  /** När alternativet är det bättre valet. Ärligt. */
  whenThem: { title: string; items: string[] };
  whenUs: { title: string; items: string[] };
  cost: Heading;
  faq: Faq[];
}

// ─── Branscher ───────────────────────────────────────────────────────────────

export interface IndustryPage {
  slug: "restauranger" | "kafeer" | "barer" | "kedjor";
  seo: Seo;
  nav: { label: string; blurb: string };
  hero: Hero;
  /** Tre saker som skaver i just den här sortens verksamhet. */
  pains: Heading & { items: Item[] };
  /** Fyra format som brukar fungera, med varför. */
  formats: Heading & { items: (Item & { lane: Lane })[] };
  /** Hur en vecka ser ut. */
  week: Heading & { steps: string[] };
  faq: Faq[];
}

// ─── Exempel ─────────────────────────────────────────────────────────────────

export interface ExampleConcept {
  title: string;
  /** Var idén sågs först, t.ex. "Storbritannien, snabbmat". */
  origin: string;
  lane: Lane;
  premise: string;
  /** Vad som ändrades för att passa verksamheten. */
  adapted: string;
  scenes: string[];
}

export interface ExampleBusiness {
  id: string;
  name: string;
  type: string;
  city: string;
  /** TikTok-konto utan @. Tom sträng om okänt. */
  handle: string;
  intro: string;
  /** Vad stället har att filma med. */
  conditions: string[];
  concepts: ExampleConcept[];
}

export interface ExamplesContent {
  seo: Seo;
  hero: Hero;
  /** Säger rakt ut att exemplen inte är kunder. */
  disclaimer: string;
  businesses: ExampleBusiness[];
  closing: Heading;
}

// ─── LeTrend Lab ──────────────────────────────────────────────────────────────

export interface LabContent {
  seo: Seo;
  hero: Hero;
  /** Rubriker med en rad var. Medvetet korta: läsaren får rubriken, inte hela svaret. */
  headlines: Item[];
  /** Från referensklipp till er version: fyra led. */
  pipeline: Heading & { stages: { label: string; title: string; body: string }[] };
  /** Texter till klusterkartan. */
  clusters: Heading & {
    /** 6–8 namn på kluster, 1–3 ord var. */
    labels: string[];
    legendHit: string;
    legendMiss: string;
    disclaimer: string;
  };
  /** Vad videoförståelsen fångar: 8–12 ord eller korta fraser. */
  signals: Heading & { items: string[] };
  /** Pågående arbete, bara rubriker och en rad. */
  ongoing: Heading & { items: (Item & { status: string })[] };
  closing: Heading;
}

// ─── Om oss, frågor, kom igång ───────────────────────────────────────────────

export interface AboutContent {
  seo: Seo;
  hero: Hero;
  story: { title: string; paragraphs: string[] };
  beliefs: Heading & { items: Item[] };
  team: Heading & { roles: Item[] };
}

export interface FaqContent {
  seo: Seo;
  hero: Hero;
  groups: { title: string; items: Faq[] }[];
}

export interface GetStartedContent {
  seo: Seo;
  hero: Hero;
  call: { title: string; items: string[] };
  form: {
    nameLabel: string;
    namePlaceholder: string;
    businessLabel: string;
    businessPlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
    note: string;
    error: string;
    thanksTitle: string;
    thanksBody: string;
  };
  after: Heading & { steps: Item[] };
  faq: { title: string; items: Faq[] };
}

// ─── Exempeldata i produktskärmarna ──────────────────────────────────────────

export interface DemoScene {
  role: "Krok" | "Upplägg" | "Vändning" | "Poäng" | "Avslut";
  seconds: number;
  /** Vad som syns i bild. */
  shows: string;
  /** Replik, om någon. */
  line?: string;
  /** Text i bild, om någon. */
  onScreen?: string;
}

export interface DemoConcept {
  id: string;
  title: string;
  premise: string;
  /** Varför det fungerar, en mening. */
  why: string;
  /** T.ex. "Sågs först i Storbritannien". */
  origin: string;
  lane: Lane;
  people: number;
  minutes: number;
  scenes: DemoScene[];
}

export interface DemoSlot {
  /** T.ex. "Tors 10 dec". */
  day: string;
  status: "gjord" | "nu" | "kommande";
  conceptId: string;
  /** Fler koncept att byta till. */
  alternativeIds?: string[];
}

export interface DemoResult {
  title: string;
  day: string;
  views: string;
  likes: string;
  fromPlan: boolean;
}

export interface DemoLibraryClip {
  title: string;
  market: string;
  format: string;
  /** T.ex. "4 dagar". */
  age: string;
  lane: Lane;
  requires: string[];
}

export interface DemoContent {
  /** Påhittad verksamhet som bara finns i skärmarna. */
  business: { name: string; type: string; city: string };
  cm: { name: string };
  /** T.ex. "Tisdag och torsdag". */
  pace: string;
  concepts: DemoConcept[];
  plan: DemoSlot[];
  results: DemoResult[];
  library: DemoLibraryClip[];
  /** Etiketter i skärmarna. */
  labels: {
    now: string;
    next: string;
    done: string;
    choose: string;
    swap: string;
    decline: string;
    filmBy: string;
    openTemplate: string;
    scenes: string;
    lines: string;
    onScreen: string;
    howItWent: string;
    fromPlan: string;
    own: string;
    library: string;
    ask: string;
    askPlaceholder: string;
    makeConcept: string;
    sampleData: string;
  };
  laneNames: Record<Lane, string>;
}
