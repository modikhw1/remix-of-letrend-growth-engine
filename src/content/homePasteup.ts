// Startsidans texter (klippboksversionen). Källa: ägarens dokument "LeTrend – sidtexter", del 1.
// Priserna hämtas från pricing.ts och står inte här.

export const homePasteup = {
  nav: [
    { label: "Så funkar det", to: "/sa-funkar-det" },
    { label: "Exempel", to: "/exempel" },
    { label: "Priser", to: "/priser" },
  ],
  cta: { label: "Boka ett samtal", to: "/kom-igang" },

  hero: {
    chip: "TIKTOK",
    eyebrow: "för restaurangbranschen",
    /** Hela rubriken, i tre delar: klippta bokstäver, löpande text och det understrukna ordet. */
    cut: "FÄRDIGA TIKTOK- IDÉER",
    cutSpoken: "Färdiga TikTok-idéer",
    rest: "för restauranger, kaféer och",
    last: "barer",
    lead: "Vi hittar klipp som redan har funkat för restauranger i andra länder och gör om dem till er lokal. Er personal filmar med mobilen och appen klipper.",
    secondary: { label: "Så funkar det", to: "/sa-funkar-det" },
    facts: ["Ni filmar, vi planerar", "Egen content manager", "Klippmall i mobilen"],
    marquee: ["VI HITTAR KLIPPET", "VI GÖR OM DET", "NI FILMAR", "APPEN KLIPPER", "NI PUBLICERAR"],
  },

  why: {
    title: "Vad ni får ut av TikTok",
    body: "Många ställen vet att de borde finnas på TikTok men inte vad de ska lägga upp. Den som publicerar regelbundet, och rätt saker, hänger med i vad som funkar och blir känd i området.",
    photos: [
      { chip: "RESTAURANG", text: "Kök och matsal", alt: "Tre kockar skrattar i ett restaurangkök" },
      { chip: "KAFÉ", text: "Disken och maskinen", alt: "En barista i keps vid espressomaskinen" },
      { chip: "BAR", text: "Bakom bardisken", alt: "Två personer skrattar lutade mot en bardisk" },
    ],
  },

  ideas: {
    title: "Klippet, gjort om för just er",
    body: "Vi letar upp klipp som nyss har gått bra utomlands, ofta innan de har nått Sverige. Utspelar sig originalet i en bar och ni driver ett kafé gör vi om klippet: vi delar upp det i scener, byter miljö och skriver nytt manus. Ni ser hur det ska se ut hos er innan ni filmar.",
    labels: [
      { chip: "ORIGINAL", text: "En bar utomlands" },
      { chip: "ER VERSION", text: "Ert kafé" },
    ],
  },

  series: {
    title: "Ett klipp i taget, men med en plan",
    body: "Vi sätter ihop klippen till en serie som passar ert ställe, med lagom mycket humor, lagom ofta och en tanke bakom ordningen.",
    deco: "KLIPP",
  },

  how: {
    title: "Så går det till",
    steps: [
      { title: "Vi väljer klipp", body: "Er content manager väljer klipp och skriver manus." },
      { title: "Konceptet i appen", body: "Konceptet ligger i appen med scener, repliker och text i bild." },
      { title: "Ni filmar", body: "Personalen filmar en scen i taget och appen klipper." },
    ],
  },

  able: {
    title: "Ni behöver inte vara vana framför kameran",
    // Meningen om inspelningstid läggs till när ägaren angett antal minuter.
    body: "Vi väljer koncept efter vad er personal klarar och vill göra. Har ni någon som gillar att filma är ni redan igång.",
    tags: ["SCEN I TAGET", "MED MOBILEN"],
  },

  human: {
    title: "Idéerna kommer från människor, inte från AI",
    body: "Allt utgår från riktiga klipp som redan har funkat. En person hos oss väljer ut dem och skriver om dem för er. AI använder vi bara för att visa hur klippet kan se ut i er lokal. Det ni publicerar filmar ni själva.",
    crossed: "AI-IDÉER",
    label: { chip: "IDÉ", text: "Från riktiga klipp" },
  },

  compare: {
    title: "Jämfört med andra alternativ",
    body: "En byrå filmar och klipper åt er, men det kostar mer och kräver inspelningsdagar. Låter ni någon i personalen sköta det själv blir det ofta kul, men utan plan. Hos oss står vi för idéerna och planen, och ni för inspelningen.",
    plansCta: { label: "Se priser", to: "/priser" },
    note: "Ingen bindningstid. Fler klipp i veckan eller flera enheter: pris i offert.",
  },

  final: {
    title: "BOKA ETT SAMTAL",
    spoken: "Boka ett samtal",
    body: "Vi går igenom ert ställe och visar vilka klipp vi skulle börja med.",
  },

  footer: [
    { label: "Så funkar det", to: "/sa-funkar-det" },
    { label: "Priser", to: "/priser" },
    { label: "Om oss", to: "/om-oss" },
    { label: "Användarvillkor", to: "/villkor" },
    { label: "Integritetspolicy", to: "/integritetspolicy" },
  ],
};
