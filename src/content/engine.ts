import type { EngineContent } from "./types";

export const engine: EngineContent = {
  seo: {
    title: "Världsmotorn: TikTok-trender tidigt | LeTrend",
    description:
      "Världsmotorn samlar TikTok-klipp som fungerar i andra länder, läser dem med AI och sorterar dem efter vad ni kan filma. Så hittar ni formaten tidigt.",
  },

  hero: {
    eyebrow: "Världsmotorn",
    title: "Världsmotorn hittar TikTok-trender innan alla sett dem",
    lede: "Tusentals klipp som fungerat, ofta i andra länder, lästa och sorterade av AI. En människa väljer vilka som blir era.",
    primary: { label: "Boka ett samtal", to: "/kom-igang" },
    secondary: { label: "Så funkar det", to: "/sa-funkar-det" },
  },

  problem: {
    eyebrow: "Varför tidpunkten avgör",
    title: "Tidigt slår dyrt",
    body: "Ett upplägg som alla redan sett i sitt flöde är slut. Vare sig kameran är dyrare eller ljuset bättre.",
    points: [
      {
        title: "Format rör sig",
        body: "Ett skämt börjar på ett konto, dyker upp på tre till och vandrar sedan över språkgränser. Så ser TikTok ut.",
      },
      {
        title: "Publiken här har inte sett det",
        body: "Det som nyss fungerade i Storbritannien eller Sydkorea kan vara okänt i ett svenskt flöde. Där finns utrymmet.",
      },
      {
        title: "Sent är bara ett till",
        body: "När tittaren känner igen kroken innan den är slut scrollar man vidare. Då hjälper ingen produktion.",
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
        body: "Klipp som fungerat samlas från många länder och sorters ställen. Biblioteket fylls varje vecka.",
      },
      {
        title: "Läser",
        body: "AI med videoförståelse går igenom varje klipp en gång: scener, repliker, vad som bär och vad det kräver att filma.",
      },
      {
        title: "Matchar",
        body: "Klippet ställs mot det ni har att filma med. Facket sätts: Som det är, Anpassa eller Bygg om.",
      },
      {
        title: "Människa godkänner",
        body: "Er content manager väljer, skriver om och lägger konceptet i planen. Inget når er utan att en människa sagt ja.",
      },
    ],
  },

  reading: {
    eyebrow: "Vad som läses ut",
    title: "Ett klipp, genomgånget en gång",
    body: "Det här vet motorn om varje klipp i biblioteket.",
    fields: [
      {
        title: "Premiss",
        body: "Vad som händer, i en mening. Det som gör att någon stannar kvar.",
      },
      {
        title: "Scenerna",
        body: "Klippet delat i Krok, Upplägg, Vändning, Poäng och Avslut, med längd på varje del.",
      },
      {
        title: "Repliker och text i bild",
        body: "Vad som sägs och vad som syns som text. Båda följer med till konceptet.",
      },
      {
        title: "Format och kluster",
        body: "Vilken sort det är och vart det hör: personlighet, form, tempo.",
      },
      {
        title: "Vad det kräver",
        body: "Antal personer, vilka delar av lokalen, rekvisita och vad någon behöver klara framför kameran.",
      },
      {
        title: "Vad som bär",
        body: "Det som får klippet att fungera. Det är det som ska följa med när idén flyttar till er.",
      },
    ],
  },

  fit: {
    eyebrow: "Passform",
    title: "Tre fack för varje klipp",
    body: "Er content manager vet vad ni har att filma med. Varje klipp hamnar i ett av tre fack.",
    lanes: [
      {
        id: "som-det-ar",
        name: "Som det är",
        body: "Idén går att filma nästan rakt av hos er. Manuset skrivs ändå om med era ord.",
      },
      {
        id: "anpassa",
        name: "Anpassa",
        body: "Idén håller, men något behöver ändras: fler personer, en annan del av lokalen eller annan rekvisita.",
      },
      {
        id: "bygg-om",
        name: "Bygg om",
        body: "Det som bär klippet kan flytta. Nästan allt runt omkring görs om för er.",
      },
    ],
  },

  limits: {
    eyebrow: "Vad motorn inte gör",
    title: "Gränserna, rakt ut",
    items: [
      {
        title: "Den lovar inga visningar",
        body: "Motorn vet vad som fungerat någon annanstans. Den vet inte vad algoritmen gör med just ert klipp.",
      },
      {
        title: "Den gör inga klipp",
        body: "Ingen AI-genererad bild. Ingen AI-röst i det som publiceras. Varje klipp spelas in av er.",
      },
      {
        title: "Den bestämmer inte ensam",
        body: "En modell föreslår. En människa godkänner innan något hamnar i er plan.",
      },
      {
        title: "Den missar ibland",
        body: "Ironi, lokal humor och tajming går inte alltid att läsa ur ett klipp. Därför tittar en människa också.",
      },
    ],
  },

  faq: {
    title: "Frågor om Världsmotorn",
    items: [
      {
        q: "Varifrån kommer klippen i biblioteket?",
        a: "Från TikTok, i många länder. Vi sparar vad vi lärt oss av varje klipp: scener, repliker, vad som bär. Själva klippen sparar vi inte.",
      },
      {
        q: "Väljer AI vilka klipp vi ska göra?",
        a: "AI läser och sorterar. Er content manager väljer vilka som blir koncept. En modell föreslår, en människa bestämmer.",
      },
      {
        q: "Hur stort är biblioteket?",
        a: "Tusentals klipp, ordnade i kluster efter träffar och missar, personlighet, form och tempo. Det fylls på varje vecka.",
      },
      {
        q: "Varför letar ni i andra länder?",
        a: "Det som nyss fungerat någon annanstans har publiken här inte sett. Det ger ett försprång som ingen produktion kan köpa.",
      },
    ],
  },
};
