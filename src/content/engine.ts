import type { EngineContent } from "./types";

export const engine: EngineContent = {
  seo: {
    title: "Världsmotorn: TikTok-trender i tid | LeTrend",
    description:
      "Världsmotorn är systemet bakom LeTrend. Det samlar TikTok-klipp som fungerar i andra länder, läser dem med AI och sorterar dem efter vad ni kan filma.",
  },

  hero: {
    eyebrow: "Världsmotorn",
    title: "Världsmotorn hittar TikTok-trender medan de är nya",
    lede: "Ett system som samlar klipp som redan fungerar, ofta i andra länder, och läser vad som får dem att fungera. En människa avgör vad som når er.",
    primary: { label: "Boka ett samtal", to: "/kom-igang" },
    secondary: { label: "Så funkar det", to: "/sa-funkar-det" },
  },

  problem: {
    eyebrow: "Varför tidpunkten avgör",
    title: "Tidigt slår dyrt",
    body: "Ett format som redan synts i varje svenskt flöde är förbrukat. Bättre bild eller dyrare produktion ändrar inte det.",
    points: [
      {
        title: "Formaten vandrar",
        body: "Ett upplägg som fungerar på ett ställe dyker upp på andra konton och i andra länder. Så fungerar TikTok.",
      },
      {
        title: "Publiken här har inte sett det",
        body: "Det som nyss bar i Storbritannien eller Sydkorea kan vara okänt i ett svenskt flöde. Där finns utrymmet.",
      },
      {
        title: "Sent är bara ett till",
        body: "När alla redan gjort samma sak känner tittaren igen kroken innan den är slut. Då scrollar man vidare.",
      },
    ],
  },

  viz: {
    title: "Ett format rör sig mellan marknader",
    markets: ["USA", "Storbritannien", "Sydkorea", "Tyskland", "Sverige"],
    caughtLabel: "Här fångar motorn det",
    lateLabel: "Här har alla redan sett det",
    axisLabel: "Tid",
    disclaimer: "Diagrammet är en illustration av mönstret. Det är inte mätdata.",
  },

  how: {
    eyebrow: "Så arbetar motorn",
    title: "Från fångat klipp till godkänt koncept",
    body: "Motorn föreslår. Människor bestämmer.",
    steps: [
      {
        title: "Fångar",
        body: "Klipp som redan fungerar samlas i ett bibliotek, från många länder och många sorters ställen.",
      },
      {
        title: "Läser",
        body: "AI med videoförståelse går igenom varje klipp en gång: vad som händer, scenerna, replikerna och vad det kräver.",
      },
      {
        title: "Matchar",
        body: "Klippet ställs mot det ni har att filma med och hamnar i ett fack: Som det är, Anpassa eller Bygg om.",
      },
      {
        title: "Människa godkänner",
        body: "Er content manager väljer, skriver om och godkänner. Inget når er utan att en människa har sagt ja.",
      },
    ],
  },

  reading: {
    eyebrow: "Vad som läses ut",
    title: "Ett klipp, genomgånget en gång",
    body: "Det här vet vi om varje klipp i biblioteket.",
    fields: [
      {
        title: "Vad som händer",
        body: "Premissen i en mening. Det som gör att någon stannar.",
      },
      {
        title: "Scener",
        body: "Klippet delat i roller, Krok, Upplägg, Vändning, Poäng och Avslut, med längd på varje.",
      },
      {
        title: "Repliker och text",
        body: "Vad som sägs och vad som står i bild.",
      },
      {
        title: "Sort",
        body: "Vilket format det är och vilka kluster det hör till: personlighet, form, tempo.",
      },
      {
        title: "Vad det kräver",
        body: "Hur många som är med, vilka delar av lokalen, rekvisita och vad någon behöver klara framför kameran.",
      },
      {
        title: "Vad som bär",
        body: "Det som får just det här klippet att fungera. Det är det som ska följa med när idén flyttar till er.",
      },
    ],
  },

  fit: {
    eyebrow: "Passform",
    title: "Tre fack för varje klipp",
    body: "Er content manager säger en gång vad ni har att filma med. Sedan hamnar varje klipp i ett av tre fack.",
    lanes: [
      {
        id: "som-det-ar",
        name: "Som det är",
        body: "Klippet går att spela in hos er nästan som det är. Manuset skrivs ändå om med era ord.",
      },
      {
        id: "anpassa",
        name: "Anpassa",
        body: "Idén håller, men något behöver ändras: fler personer, en annan del av lokalen eller en annan rekvisita.",
      },
      {
        id: "bygg-om",
        name: "Bygg om",
        body: "Det som bär klippet går att flytta. Nästan allt runt omkring görs om för er.",
      },
    ],
  },

  limits: {
    eyebrow: "Vad motorn inte gör",
    title: "Gränserna, rakt ut",
    items: [
      {
        title: "Den lovar inga visningar",
        body: "Motorn vet vad som har fungerat någon annanstans. Den vet inte vad algoritmen gör med ert klipp.",
      },
      {
        title: "Den gör inga klipp",
        body: "Ingen AI-genererad bild och ingen AI-röst. Varje klipp spelas in av er.",
      },
      {
        title: "Den bestämmer inte själv",
        body: "En modell föreslår. En människa godkänner innan något når er.",
      },
      {
        title: "Den missar ibland",
        body: "Ironi, lokal humor och tajming går inte alltid att läsa ut rätt. Därför tittar en människa också.",
      },
    ],
  },

  faq: {
    title: "Frågor om Världsmotorn",
    items: [
      {
        q: "Var kommer klippen ifrån?",
        a: "Från TikTok, i många länder. Det vi sparar är vad vi lärt oss av klippen: scener, repliker, vad som bär. Själva klippen sparar vi inte.",
      },
      {
        q: "Är det AI som väljer våra klipp?",
        a: "AI läser och sorterar. Er content manager väljer. En modell föreslår och en människa godkänner.",
      },
      {
        q: "Hur många klipp finns i biblioteket?",
        a: "Tusentals, ordnade i kluster efter träffar och missar, personlighet, form och tempo. Det fylls på hela tiden.",
      },
      {
        q: "Varför letar ni i andra länder?",
        a: "Det som nyss fungerat någon annanstans har publiken här inte sett än. Det ger er ett försprång.",
      },
    ],
  },
};
