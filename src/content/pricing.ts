// Ägarens beslut 2026-12-07 (kväll): fasta priser. Lugn 2 999, Stadig 4 999 (mitten), Tät i offert.
import type { PricingContent } from "./types";

export const pricing: PricingContent = {
  seo: {
    title: "TikTok-marknadsföring till fasta priser | LeTrend",
    description:
      "Tre paket för restauranger, kaféer och barer. Lugn 2 999 kr, Stadig 4 999 kr, Tät i offert. Ingen bindningstid. Ni filmar, vi gör planen.",
  },

  hero: {
    eyebrow: "priser",
    title: "TikTok-marknadsföring till fasta priser",
    lede: "Lugn kostar 2 999 kr i månaden, Stadig 4 999 kr. Tät prissätts i offert. Alla priser exklusive moms. Skillnaden är takten och hur djupt vi skriver om koncepten för er. Ingen bindningstid.",
    primary: { label: "Boka ett samtal", to: "/kom-igang" },
    secondary: { label: "Så funkar det", to: "/sa-funkar-det" },
  },

  plans: [
    {
      name: "Lugn",
      price: "2 999",
      unit: "kr/mån exkl. moms",
      tagline: "Ett klipp i veckan, med plan och uppföljning.",
      forWho: "Vill ni komma igång utan att ta i för hårt.",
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
      price: "4 999",
      unit: "kr/mån exkl. moms",
      tagline: "Två klipp i veckan, alla fack och tätare avstämning.",
      forWho: "För ställen som vill hålla jämn takt i flödet.",
      features: [
        "Takt: två dagar i veckan",
        "Två alternativ per plats",
        "Alla tre fack: Som det är, Anpassa och Bygg om",
        "Avstämning med er content manager varannan vecka",
        "Klippmallar i LeTrend-appen",
        "Hur det gick, klipp för klipp",
      ],
      highlight: true,
      badge: "de flesta väljer det",
    },
    {
      name: "Tät",
      price: "",
      unit: "Pris i offert",
      tagline: "Tre klipp i veckan eller fler, en enhet eller flera.",
      forWho: "Kedjor och verksamheter med flera konton.",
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
    title: "Ingår i alla paket",
    items: [
      "En egen content manager",
      "Koncept ur Världsmotorn, skrivna för er lokal",
      "Planen med platser, dagar och alternativ",
      "LeTrend-appen med klippmallar",
      "Hur det gick, klipp för klipp",
      "Ingen bindningstid",
    ],
  },

  why: {
    eyebrow: "varför priset blir lägre",
    title: "Samma hantverk, lägre pris",
    body: "Det dyraste i en produktion är att ha folk på plats med kamera, ljus och restid. Det ledet gör ni själva, med mobilen.",
    points: [
      {
        title: "Ingen filmare på plats",
        body: "Ingen bokar inspelningsdagar, åker till er eller bär in utrustning. Ni filmar när det passar.",
      },
      {
        title: "Klippningen sker i mallen",
        body: "Klippmallen håller tempo och scenlängder. Ingen sitter och redigerar åt er timme för timme.",
      },
      {
        title: "Idéarbetet försvinner inte",
        body: "Urval, koncept, plan och uppföljning finns kvar. Där gör motorn och er content manager jobbet.",
      },
    ],
  },

  compare: {
    eyebrow: "vad pengarna går till",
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
            "Er tid",
            "Urval, koncept, plan och uppföljning",
          ],
        },
        {
          label: "Inspelning",
          values: ["Ingår, stor del av priset", "Ingår i uppdraget", "Er tid", "Er tid, med konceptet som stöd"],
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
        "Tabellen visar hur arbetet fördelas. En byrå kan ta hela produktionen, det gör inte vi.",
    },
  },

  terms: {
    eyebrow: "betalning",
    title: "Offert, kort, månad för månad",
    items: [
      {
        title: "Offert först",
        body: "Ni får en offert med pris och startdatum efter samtalet. Ingen självregistrering.",
      },
      {
        title: "Kort ger tillgång",
        body: "Godkänn offerten och lägg in ett kort. Då öppnas appen och planen börjar fyllas.",
      },
      {
        title: "Månadsvis kortbetalning",
        body: "En gång i månaden dras kortet. Ingen faktura.",
      },
      {
        title: "Ingen bindningstid",
        body: "Månad för månad. Avsluta när ni vill.",
      },
    ],
  },

  faq: {
    title: "Frågor om pris och betalning",
    items: [
      {
        q: "Varför kan man inte registrera sig direkt?",
        a: "Vi behöver veta vad ni har att filma med innan vi sätter ett pris. Därför börjar det med ett samtal.",
      },
      {
        q: "Varför prissätts Tät i offert?",
        a: "Tät är byggt för kedjor och verksamheter med flera enheter. Antalet konton och publiceringstakten varierar, så priset sätts efter ett samtal.",
      },
      {
        q: "Ingår moms i priset?",
        a: "Nej. Alla priser anges exklusive moms.",
      },
      {
        q: "Kan vi byta paket?",
        a: "Ja. Ingen bindningstid, så takten kan ändras när behovet ändras. Ta det med er content manager.",
      },
      {
        q: "Kan vi betala mot faktura?",
        a: "Nej. Kortbetalning, månad för månad.",
      },
      {
        q: "Ingår inspelning i priset?",
        a: "Nej. Ni filmar själva med mobilen och klippmallen. Det är det som håller priset nere.",
      },
      {
        q: "Vad kostar en contentbyrå jämfört med er?",
        a: "Det varierar för mycket för att vi ska sätta en siffra. Skillnaden är att en byrå tar betalt för filmare, resor, utrustning och redigering. Det gör inte vi.",
      },
    ],
  },
};
