import type { ProcessContent } from "./types";

export const howItWorks: ProcessContent = {
  seo: {
    title: "Så funkar det: från trend till klipp | LeTrend",
    description:
      "Så går det till när LeTrend hittar ett TikTok-klipp som fungerar, gör det till ett koncept för er lokal och lägger det i planen ni filmar efter.",
  },

  hero: {
    eyebrow: "Så funkar det",
    title: "Så funkar det, från trend till ert klipp",
    lede: "Det mesta händer innan ni tar fram mobilen. Ni ser det som behövs: ett koncept, en dag och en mall att filma i.",
    primary: { label: "Boka ett samtal", to: "/kom-igang" },
    secondary: { label: "Se plattformen", to: "/plattformen" },
  },

  roles: {
    eyebrow: "Vem gör vad",
    title: "Ni filmar. Vi vet vad.",
    body: "Arbetet är delat så att det går att hålla, även en fredag med fullt i matsalen.",
    you: {
      title: "Ni",
      items: [
        "Berättar en gång vad ni har att filma med",
        "Väljer ett alternativ på varje plats, eller avböjer och säger varför",
        "Spelar in med mobilen, med er personal i er lokal",
        "Klipper i LeTrend-appen med klippmallen",
        "Publicerar på ert eget konto",
      ],
    },
    we: {
      title: "Vi",
      items: [
        "Samlar och läser klipp som fungerar, ofta i andra länder",
        "Sorterar dem efter vad ni kan filma",
        "Skriver om dem till koncept för er, scen för scen",
        "Håller ordning på planen och takten",
        "Följer upp hur det gick och justerar planen",
      ],
    },
  },

  phases: {
    eyebrow: "Gången",
    title: "Sex steg från trend till uppföljning",
    body: "Varje klipp ni spelar in har gått samma väg.",
    steps: [
      {
        title: "Ett klipp fångas",
        body: "Någonstans, ofta i ett annat land, fungerar ett klipp. Det hamnar i vårt bibliotek.",
        who: "Världsmotorn",
        detail: "Biblioteket rymmer tusentals lästa klipp, ordnade i kluster.",
        mock: "bibliotek",
      },
      {
        title: "Det läses och sorteras",
        body: "AI med videoförståelse går igenom klippet en gång: scener, repliker, vilken sort det är, vad det kräver och vad som får det att fungera.",
        who: "Världsmotorn",
        detail: "Mot det ni har att filma med hamnar klippet i ett fack: Som det är, Anpassa eller Bygg om.",
        mock: "bibliotek",
      },
      {
        title: "Det blir ett koncept för er",
        body: "Er content manager skriver om idén för er lokal och er personal. Scenerna får sina roller, längder, repliker och text i bild.",
        who: "Er content manager",
        detail: "En modell föreslår. En människa godkänner innan något når er.",
        mock: "koncept",
      },
      {
        title: "Det hamnar i planen",
        body: "Konceptet läggs på en plats i er plan, med en dag och ett till tre alternativ. Ni väljer ett, eller avböjer och säger varför.",
        who: "Er content manager och ni",
        detail: "Takten är de veckodagar ni publicerar.",
        mock: "plan",
      },
      {
        title: "Ni filmar och klipper med mallen",
        body: "Öppna konceptet i LeTrend-appen. En knapp tar er till klippmallen, som håller scenlängderna och visar vad som ska spelas in i varje scen.",
        who: "Ni",
        detail: "Ingen behöver kunna redigera. Klippet blir lika välklippt som hos en byrå.",
        mock: "nu",
      },
      {
        title: "Det publiceras och följs upp",
        body: "Ni publicerar. Klippet syns under Hur det gick, nyast först, och vi ser vilka som var planens och vilka som var era egna.",
        who: "Ni och er content manager",
        detail: "Veckan står som 2 av 2 när båda platserna är gjorda.",
        mock: "resultat",
      },
    ],
  },

  week: {
    eyebrow: "En vanlig vecka",
    title: "Tisdag och torsdag",
    body: "Så kan en vecka se ut med en takt på två publiceringsdagar.",
    days: [
      {
        day: "Måndag",
        what: "Veckans platser ligger klara. Ni väljer alternativ för tisdag och torsdag.",
        who: "Ni",
      },
      {
        day: "Tisdag",
        what: "Ni spelar in före lunchen, klipper med mallen och publicerar.",
        who: "Ni",
      },
      {
        day: "Onsdag",
        what: "Er content manager ser hur tisdagens klipp togs emot och fyller på planen framåt.",
        who: "Er content manager",
      },
      {
        day: "Torsdag",
        what: "Andra klippet. Samma gång: konceptet, mallen, publicera.",
        who: "Ni",
      },
      {
        day: "Fredag",
        what: "Veckan står som 2 av 2. Nästa veckas platser har fått sina alternativ.",
        who: "Er content manager",
      },
      {
        day: "Hela veckan",
        what: "Motorn fångar och läser nya klipp. Det som passar er hamnar hos er content manager.",
        who: "Världsmotorn",
      },
    ],
  },

  onboarding: {
    eyebrow: "Komma igång",
    title: "Fyra steg före första klippet",
    body: "Ingen självregistrering. Allt börjar med ett samtal.",
    steps: [
      {
        title: "Samtal",
        body: "Ni berättar om ert ställe och vad ni vill med TikTok. Vi berättar hur det funkar och om det passar.",
      },
      {
        title: "Offert",
        body: "Ni får en offert med pris och startdatum. Godkänd offert och kort ger tillgång till appen.",
      },
      {
        title: "Förutsättningar",
        body: "Er content manager går igenom vad ni har att filma med: hur många som kan vara med, lokalens delar, tider, rekvisita och vad någon klarar framför kameran.",
      },
      {
        title: "Första platsen",
        body: "Planen fylls. Första platsen får sin dag och sina alternativ, och ni filmar.",
      },
    ],
  },

  faq: {
    title: "Frågor om hur det funkar",
    items: [
      {
        q: "Måste vi följa konceptet exakt?",
        a: "Nej. Konceptet är en ritning. Passar en replik inte er, byt den. Er content manager vill hellre höra vad som skavde än få ett stelt klipp.",
      },
      {
        q: "Vad händer om vi avböjer ett alternativ?",
        a: "Ni säger varför, med några ord. Det hjälper er content manager att träffa bättre nästa gång.",
      },
      {
        q: "Hur ofta stämmer vi av med vår content manager?",
        a: "Det beror på vilket paket ni har. Däremellan når ni er content manager när något behöver ändras.",
      },
      {
        q: "Kan vi publicera egna klipp också?",
        a: "Ja. De syns under Hur det gick bredvid planens klipp, markerade som egna.",
      },
      {
        q: "Behöver vi köpa utrustning?",
        a: "Nej. En mobil räcker. Klippmallen i LeTrend-appen sköter klippningen.",
      },
    ],
  },
};
