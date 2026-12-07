import type { SiteContent } from "./types";

export const site: SiteContent = {
  description:
    "LeTrend hjälper restauranger, kaféer och barer att göra TikTok-klipp som fungerar. Ni filmar själva med mobilen, vi står för idéerna och planen.",
  cta: {
    primary: { label: "Boka ett samtal", to: "/kom-igang" },
    secondary: { label: "Så funkar det", to: "/sa-funkar-det" },
  },
  trust: ["Ingen bindningstid", "Månadsvis kortbetalning", "Egen content manager"],
  nav: {
    groups: [
      {
        label: "Tjänsten",
        items: [
          { label: "Så funkar det", blurb: "Från trend utomlands till er lokal", to: "/sa-funkar-det" },
          { label: "Världsmotorn", blurb: "Klipp som redan fungerat, sorterade", to: "/varldsmotorn" },
          { label: "Originalitet", blurb: "Vad vi lånar och vad vi aldrig rör", to: "/originalitet" },
          { label: "Exempel", blurb: "Koncept för riktiga ställen", to: "/exempel" },
          { label: "LeTrend Lab", blurb: "Pågående arbete under huven", to: "/labbet" },
        ],
      },
      {
        label: "Plattformen",
        items: [
          { label: "Översikt", blurb: "Appen, studion och motorn", to: "/plattformen" },
          { label: "Planen", blurb: "Platser, dagar och alternativ", to: "/plattformen/planen" },
          { label: "Koncept", blurb: "Scen för scen, med repliker och text", to: "/plattformen/koncept" },
          { label: "Inspelning", blurb: "Klippmallen som håller längderna", to: "/plattformen/inspelning" },
          { label: "Uppföljning", blurb: "Publicerade klipp, nyast först", to: "/plattformen/uppfoljning" },
          { label: "Content manager", blurb: "Människan som ansvarar för er", to: "/plattformen/content-manager" },
        ],
      },
      {
        label: "Jämför",
        items: [
          { label: "LeTrend eller contentbyrå", blurb: "Samma idéarbete, ingen filmare på plats", to: "/jamfor/contentbyra" },
          { label: "LeTrend eller göra själv", blurb: "Ni filmar ändå, nu med en plan", to: "/jamfor/gora-sjalv" },
          { label: "LeTrend eller UGC-kreatörer", blurb: "Er personal framför kameran", to: "/jamfor/ugc-kreatorer" },
          { label: "För restauranger", blurb: "Klipp från kök och matsal", to: "/for/restauranger" },
          { label: "För kaféer", blurb: "Klipp vid disken och maskinen", to: "/for/kafeer" },
          { label: "För barer", blurb: "Klipp bakom bardisken", to: "/for/barer" },
          { label: "För kedjor", blurb: "Flera enheter, en ordning", to: "/for/kedjor" },
        ],
      },
    ],
    links: [
      { label: "Priser", to: "/priser" },
      { label: "Om oss", to: "/om-oss" },
    ],
  },
  footer: {
    blurb:
      "LeTrend hjälper restauranger, kaféer och barer att göra TikTok-klipp som fungerar. Ni filmar själva i er lokal. Vi väljer vad, scen för scen, och håller ordning på planen.",
    location: "Uppsala, Sverige",
    email: "hej@letrend.se",
    columns: [
      {
        title: "Tjänsten",
        links: [
          { label: "Så funkar det", to: "/sa-funkar-det" },
          { label: "Världsmotorn", to: "/varldsmotorn" },
          { label: "Originalitet", to: "/originalitet" },
          { label: "LeTrend Lab", to: "/labbet" },
          { label: "Priser", to: "/priser" },
        ],
      },
      {
        title: "Plattformen",
        links: [
          { label: "Översikt", to: "/plattformen" },
          { label: "Planen", to: "/plattformen/planen" },
          { label: "Koncept", to: "/plattformen/koncept" },
          { label: "Inspelning", to: "/plattformen/inspelning" },
          { label: "Uppföljning", to: "/plattformen/uppfoljning" },
          { label: "Content manager", to: "/plattformen/content-manager" },
        ],
      },
      {
        title: "Jämför och branscher",
        links: [
          { label: "Jämfört med contentbyrå", to: "/jamfor/contentbyra" },
          { label: "Jämfört med att göra själv", to: "/jamfor/gora-sjalv" },
          { label: "Jämfört med UGC-kreatörer", to: "/jamfor/ugc-kreatorer" },
          { label: "För restauranger", to: "/for/restauranger" },
          { label: "För kaféer", to: "/for/kafeer" },
          { label: "För barer", to: "/for/barer" },
          { label: "För kedjor", to: "/for/kedjor" },
        ],
      },
      {
        title: "LeTrend",
        links: [
          { label: "Om oss", to: "/om-oss" },
          { label: "Frågor", to: "/fragor" },
          { label: "Kom igång", to: "/kom-igang" },
          { label: "Exempel", to: "/exempel" },
        ],
      },
    ],
  },
  closing: {
    title: "Ni filmar. Vi vet vad.",
    body: "Berätta om ert ställe, så visar vi hur en plan kan se ut. Ni får en offert efteråt, utan bindningstid.",
  },
};
