// Ägarens beslut 2026-12-07: bara ett från-pris visas (4 999 kr/mån). Övriga paket prissätts i offert.
import type { PricingContent } from "./types";

export const pricing: PricingContent = {
  seo: {
    title: "Priser för TikTok-marknadsföring | LeTrend",
    description:
      "Priser för LeTrends TikTok-tjänst för restauranger, kaféer och barer. Tre paket, månadsvis kortbetalning, offert före start och ingen bindningstid.",
  },

  hero: {
    eyebrow: "Priser",
    title: "Priser för TikTok-marknadsföring utan filmteam",
    lede: "Tre paket som skiljer sig i takt och i hur djupt vi anpassar. Från 4 999 kr i månaden exklusive moms, utan bindningstid. Ert pris står i offerten.",
    primary: { label: "Boka ett samtal", to: "/kom-igang" },
    secondary: { label: "Så funkar det", to: "/sa-funkar-det" },
  },

  plans: [
    {
      name: "Lugn",
      price: "4 999",
      pricePrefix: "från",
      unit: "kr/mån exkl. moms",
      tagline: "Ett klipp i veckan, ordentligt gjort.",
      forWho: "För er som vill komma igång och hitta formen.",
      features: [
        "Takt: en dag i veckan",
        "Ett alternativ per plats",
        "Koncept i facken Som det är och Anpassa",
        "Avstämning med er content manager varje månad",
        "Klippmallar i LeTrend-appen",
        "Hur det gick, klipp för klipp",
      ],
    },
    {
      name: "Stadig",
      price: "",
      unit: "Pris i offert",
      tagline: "Två klipp i veckan och djupare anpassning.",
      forWho: "För ställen som vill synas varje vecka med en jämn takt.",
      features: [
        "Takt: två dagar i veckan",
        "Två alternativ per plats",
        "Alla tre fack: Som det är, Anpassa och Bygg om",
        "Avstämning med er content manager varannan vecka",
        "Klippmallar i LeTrend-appen",
        "Hur det gick, klipp för klipp",
      ],
      highlight: true,
      badge: "Rekommenderas",
    },
    {
      name: "Tät",
      price: "",
      unit: "Pris i offert",
      tagline: "Tre klipp i veckan eller fler, för ett ställe eller flera.",
      forWho: "För kedjor och verksamheter med flera enheter eller konton.",
      features: [
        "Takt: tre dagar i veckan eller fler",
        "Tre alternativ per plats",
        "Alla tre fack, med Bygg om där det behövs",
        "Avstämning med er content manager varje vecka",
        "Flera enheter och konton",
        "Klippmallar och Hur det gick för varje konto",
      ],
    },
  ],

  included: {
    title: "Det här ingår alltid",
    items: [
      "En egen content manager",
      "Koncept ur Världsmotorn, skrivna för er",
      "Planen med platser, dagar och alternativ",
      "LeTrend-appen med klippmallar",
      "Hur det gick, klipp för klipp",
      "Ingen bindningstid",
    ],
  },

  why: {
    eyebrow: "Varför priset blir lägre",
    title: "Lägre kostnad, samma hantverk",
    body: "Det dyraste ledet i en produktion är att ha folk på plats. Det ledet gör ni själva, med mobilen.",
    points: [
      {
        title: "Ingen filmare på plats",
        body: "Ingen bokar inspelningsdagar, reser till er eller bär in ljus. Ni filmar när det passar er.",
      },
      {
        title: "Klippningen sker i mallen",
        body: "Klippmallen håller scenlängderna. Ingen behöver sitta och redigera åt er timme för timme.",
      },
      {
        title: "Idéarbetet blir kvar",
        body: "Ni betalar för urvalet, koncepten, planen och uppföljningen. Där gör motorn och er content manager skillnad.",
      },
    ],
  },

  compare: {
    eyebrow: "Vad pengarna går till",
    title: "Vad ni betalar för, sida vid sida",
    body: "En allmän bild. Upplägg och priser varierar mellan byråer och kreatörer.",
    table: {
      columns: ["Contentbyrå", "Frilansande kreatör", "Göra själv", "LeTrend"],
      highlight: 3,
      rows: [
        {
          label: "Ni betalar för",
          values: [
            "Strategi, idé, inspelning, resor och redigering",
            "Inspelning och klipp per uppdrag",
            "Inget, utom er tid",
            "Urval, koncept, plan och uppföljning",
          ],
        },
        {
          label: "Inspelning",
          values: ["Ingår, och står för en stor del av priset", "Ingår i uppdraget", "Er tid", "Er tid, med konceptet som stöd"],
        },
        {
          label: "Resor och utrustning",
          values: ["Ingår i priset", "Ofta inräknat", "Er mobil", "Er mobil"],
        },
        {
          label: "Redigering",
          values: ["Ingår", "Ingår oftast", "Er tid, eller köps in", "Klippmallen i appen"],
        },
        {
          label: "Idéerna",
          values: ["Byråns team", "Kreatörens egna", "Era egna", "Ur Världsmotorn, valda av en content manager"],
        },
        {
          label: "Prismodell",
          values: ["Fast månadsavgift eller per projekt", "Per klipp eller uppdrag", "Ingen avgift", "Fast pris per månad"],
        },
        {
          label: "Bindningstid",
          values: ["Vanligt med avtalstid", "Per uppdrag", "Ingen", "Ingen"],
        },
      ],
      footnote:
        "Jämförelsen gäller hur arbetet fördelas, inte enskilda leverantörer. En byrå kan ta hela produktionen åt er, vilket vi inte gör.",
    },
  },

  terms: {
    eyebrow: "Betalning",
    title: "Offert, kort, månad för månad",
    items: [
      {
        title: "Offert först",
        body: "Efter samtalet får ni en offert med pris och startdatum. Det finns ingen självregistrering.",
      },
      {
        title: "Kort ger tillgång",
        body: "När offerten är godkänd lägger ni in ett kort. Då öppnas appen och planen börjar fyllas.",
      },
      {
        title: "Månadsvis",
        body: "Ni betalar månadsvis med kort. Vi skickar ingen faktura.",
      },
      {
        title: "Ingen bindningstid",
        body: "Avtalet löper månad för månad, utan bindningstid.",
      },
    ],
  },

  faq: {
    title: "Frågor om pris och betalning",
    items: [
      {
        q: "Varför kan man inte registrera sig direkt?",
        a: "Vi vill veta vad ni har att filma med innan vi sätter ett pris. Därför börjar det med ett samtal och en offert.",
      },
      {
        q: "Vad betyder från på det största paketet?",
        a: "Priset beror på hur många enheter och konton ni har och hur tät takten är. Det exakta priset står i offerten.",
      },
      {
        q: "Ingår moms i priset?",
        a: "Nej. Priserna anges exklusive moms.",
      },
      {
        q: "Kan vi byta paket senare?",
        a: "Ja. Det finns ingen bindningstid, så takten kan ändras när behovet ändras. Ta det med er content manager.",
      },
      {
        q: "Kan vi betala mot faktura?",
        a: "Nej. Betalningen sker månadsvis med kort.",
      },
      {
        q: "Ingår inspelning i priset?",
        a: "Nej. Ni filmar själva, med mobilen och klippmallen i LeTrend-appen. Det är det som gör priset lägre.",
      },
      {
        q: "Vad kostar en contentbyrå jämfört med er?",
        a: "Det varierar för mycket för att vi ska sätta en siffra. Skillnaden ligger i vad som ingår: en byrå tar betalt för filmare, resor, utrustning och redigering. Det gör inte vi, eftersom ni filmar själva.",
      },
    ],
  },
};
