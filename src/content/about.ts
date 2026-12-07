import type { AboutContent } from "./types";

export const about: AboutContent = {
  seo: {
    title: "Om LeTrend: TikTok för restauranger | LeTrend",
    description:
      "LeTrend är ett techbolag i Uppsala som hjälper restauranger, kaféer och barer att göra TikTok-klipp som fungerar. Motor, content managers och en app.",
  },

  hero: {
    eyebrow: "Om oss",
    title: "Om LeTrend: ett techbolag för krogen",
    lede: "Vi bygger systemet som gör att en restaurang, ett kafé eller en bar kan göra bra TikTok-klipp med sin egen personal och sin egen mobil.",
    primary: { label: "Boka ett samtal", to: "/kom-igang" },
  },

  story: {
    title: "Varför vi finns",
    paragraphs: [
      "Restauranger, kaféer och barer har det som fungerar på TikTok: personal, gäster, en disk och saker som händer hela dagen. Viljan finns oftast. Det som saknas är att veta vad som ska filmas.",
      "En byrå löser det, men kostar mest för att någon ska komma ut och filma. Att göra allt själv tar tid som ingen har en tisdag förmiddag. Vi byggde LeTrend för läget däremellan: ni filmar, vi vet vad.",
      "Det kräver en motor som hittar vad som fungerar i andra länder, människor som gör om det till koncept för er, och en app som gör inspelningen enkel. Det är vad vi arbetar med i Uppsala.",
    ],
  },

  beliefs: {
    eyebrow: "Vad vi tror på",
    title: "Fyra saker vi inte ger avkall på",
    items: [
      {
        title: "Människor i förgrunden",
        body: "Klippen handlar om personalen och humorn. Verksamheten är fonden. Det som säljs syns mellan raderna.",
      },
      {
        title: "Riktigt filmat",
        body: "Varje klipp härstammar från något som faktiskt filmats. Ingen AI-genererad bild, ingen AI-röst i det som publiceras.",
      },
      {
        title: "Öppet om var idéerna kommer ifrån",
        body: "Vi lånar idéer och säger det rakt ut. Andras material använder vi aldrig.",
      },
      {
        title: "Relationen tar flera klipp",
        body: "Ett klipp gör ingen publik. Den byggs klipp för klipp, vecka för vecka.",
      },
    ],
  },

  team: {
    eyebrow: "Vilka vi är",
    title: "Rollerna bakom tjänsten",
    body: "Tre sorters arbete håller ihop det ni ser i appen.",
    roles: [
      {
        title: "Content managers",
        body: "Ansvarar för varje kund. Väljer klipp, skriver koncept och håller ordning på planen.",
      },
      {
        title: "Labbet",
        body: "Bygger Världsmotorn, videoförståelsen, klustren och lågpolyrenderingen som visar hur klippet ska se ut i kundens lokal.",
      },
      {
        title: "Grundaren och driften",
        body: "Håller ihop bolaget, kundrelationerna och det som ska fungera varje dag.",
      },
    ],
  },
};
