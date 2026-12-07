import type { SiteContent } from "./types";

export const site: SiteContent = {
  description:
    "LeTrend gör datadriven TikTok-marknadsföring för restauranger, kaféer och barer. Ni filmar själva med mobilen, vi vet vad som ska filmas.",
  cta: {
    primary: { label: "Boka ett samtal", to: "/kom-igang" },
    secondary: { label: "Så funkar det", to: "/sa-funkar-det" },
  },
  trust: ["Ingen bindningstid", "Månadsvis kortbetalning", "En content manager per kund"],
  nav: {
    groups: [
      {
        label: "Tjänsten",
        items: [
          { label: "Så funkar det", blurb: "Från klipp utomlands till er disk", to: "/sa-funkar-det" },
          { label: "Världsmotorn", blurb: "Systemet som hittar klipp som fungerar", to: "/varldsmotorn" },
          { label: "Originalitet", blurb: "Vad vi lånar och vad vi aldrig tar", to: "/originalitet" },
          { label: "Exempel", blurb: "Så kan ett koncept se ut", to: "/exempel" },
          { label: "LeTrend Lab", blurb: "Det vi bygger på just nu", to: "/labbet" },
        ],
      },
      {
        label: "Plattformen",
        items: [
          { label: "Översikt", blurb: "Appen, studion och motorn", to: "/plattformen" },
          { label: "Planen", blurb: "Platser, dagar och alternativ i ordning", to: "/plattformen/planen" },
          { label: "Koncept", blurb: "Scen för scen, med repliker", to: "/plattformen/koncept" },
          { label: "Inspelning", blurb: "Klippmallar som håller scenlängderna", to: "/plattformen/inspelning" },
          { label: "Uppföljning", blurb: "Hur det gick, klipp för klipp", to: "/plattformen/uppfoljning" },
          { label: "Content manager", blurb: "Människan som ansvarar för er", to: "/plattformen/content-manager" },
        ],
      },
      {
        label: "Jämför",
        items: [
          { label: "LeTrend eller contentbyrå", blurb: "Samma hantverk, ingen filmare på plats", to: "/jamfor/contentbyra" },
          { label: "LeTrend eller göra själv", blurb: "Ni filmar ändå. Nu vet ni vad.", to: "/jamfor/gora-sjalv" },
          { label: "LeTrend eller UGC-kreatörer", blurb: "Er egen personal framför kameran", to: "/jamfor/ugc-kreatorer" },
          { label: "För restauranger", blurb: "TikTok från kök och matsal", to: "/for/restauranger" },
          { label: "För kaféer", blurb: "TikTok vid disken och kaffemaskinen", to: "/for/kafeer" },
          { label: "För barer", blurb: "TikTok bakom bardisken", to: "/for/barer" },
          { label: "För kedjor", blurb: "Flera enheter, samma ordning", to: "/for/kedjor" },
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
      "LeTrend gör TikTok-marknadsföring för restauranger, kaféer och barer. Ni filmar själva i er lokal. Vi väljer vad, scen för scen, och håller ordning på planen.",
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
        title: "Jämför och för vem",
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
    body: "Berätta om ert ställe, så visar vi hur en plan kan se ut för er. Ni får en offert efteråt, utan bindningstid.",
  },
};
