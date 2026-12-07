import type { ProcessContent } from "./types";

export const howItWorks: ProcessContent = {
  seo: {
    title: "Så funkar det: från trend till klipp | LeTrend",
    description:
      "Sex steg från att ett klipp fångas i ett annat land till att ni filmar det i er egen lokal. Ni ser ett koncept, en dag och en mall att spela in i.",
  },

  hero: {
    eyebrow: "Så funkar det",
    title: "Så funkar det, från trend till ert klipp",
    lede: "Jobbet börjar långt innan ni plockar upp mobilen. Ni ser ett färdigt koncept, ett datum och en mall som håller tiden åt er.",
    primary: { label: "Boka ett samtal", to: "/kom-igang" },
    secondary: { label: "Se plattformen", to: "/plattformen" },
  },

  roles: {
    eyebrow: "Vem gör vad",
    title: "Ni filmar. Vi vet vad.",
    body: "Uppdelningen gör att det går att hålla, också en fredag med fullt hus.",
    you: {
      title: "Ni",
      items: [
        "Beskriver en gång vad ni har att filma med",
        "Väljer ett alternativ per plats, eller avböjer med en rad om varför",
        "Spelar in med mobilen, er personal, er lokal",
        "Klipper med klippmallen i LeTrend-appen",
        "Publicerar på ert eget konto",
      ],
    },
    we: {
      title: "Vi",
      items: [
        "Hittar klipp som redan fungerat, ofta i andra länder",
        "Sorterar dem mot vad ni kan filma",
        "Skriver om dem till koncept för er, scen för scen",
        "Lägger dem i planen och håller takten",
        "Följer upp hur det gick och ställer om planen",
      ],
    },
  },

  phases: {
    eyebrow: "Gången",
    title: "Sex steg, ett klipp i taget",
    body: "Samma väg varje gång, från trend till färdigt klipp.",
    steps: [
      {
        title: "Klippet fångas",
        body: "Någonstans fungerar ett klipp. Ofta i ett annat land, ofta i en annan bransch. Det hamnar i biblioteket.",
        who: "Världsmotorn",
        detail: "Tusentals klipp, lästa och ordnade i kluster.",
        mock: "bibliotek",
      },
      {
        title: "Klippet läses på djupet",
        body: "AI med videoförståelse går igenom det en gång: scener, repliker, sort, vad det kräver och vad som bär det.",
        who: "Världsmotorn",
        detail: "Mot er passform hamnar klippet i ett fack: Som det är, Anpassa eller Bygg om.",
        mock: "bibliotek",
      },
      {
        title: "Det skrivs om för er",
        body: "Er content manager tar idén och gör den till ett koncept för er lokal och era personer. Scenerna får roller, längder, repliker och text i bild.",
        who: "Er content manager",
        detail: "En modell föreslår. En människa godkänner innan något hamnar hos er.",
        mock: "koncept",
      },
      {
        title: "Det läggs i planen",
        body: "Konceptet får en dag och ett till tre alternativ. Ni väljer det som passar, eller avböjer med en kort rad om varför.",
        who: "Er content manager och ni",
        detail: "Takten följer de veckodagar ni publicerar.",
        mock: "plan",
      },
      {
        title: "Ni filmar med mallen",
        body: "Öppna konceptet i LeTrend-appen. En knapp tar er till klippmallen: en scen i taget, en liten förlaga som visar hur bilden ska se ut, och en timer som håller längden.",
        who: "Ni",
        detail: "Ingen behöver kunna redigera. Mallen sätter ihop klippet åt er.",
        mock: "inspelning",
      },
      {
        title: "Klippet publiceras och följs upp",
        body: "Ni lägger upp klippet på ert konto. Det dyker upp under Hur det gick, nyast först, med visningar och gillningar.",
        who: "Ni och er content manager",
        detail: "Veckan visar hur många av planens platser som blev av.",
        mock: "resultat",
      },
    ],
  },

  week: {
    eyebrow: "En vanlig vecka",
    title: "Tisdag och torsdag",
    body: "Så kan en vecka se ut när takten är två publiceringsdagar.",
    days: [
      {
        day: "Måndag",
        what: "Veckans platser ligger redo. Ni ser alternativen och väljer för tisdag och torsdag.",
        who: "Ni",
      },
      {
        day: "Tisdag",
        what: "Spela in före lunch, klipp med mallen, publicera.",
        who: "Ni",
      },
      {
        day: "Onsdag",
        what: "Er content manager kollar hur tisdagens klipp landade och fyller på planen framåt.",
        who: "Er content manager",
      },
      {
        day: "Torsdag",
        what: "Andra klippet för veckan. Samma gång: koncept, mall, publicera.",
        who: "Ni",
      },
      {
        day: "Fredag",
        what: "Veckan står som 2 av 2. Nästa veckas platser har fått sina alternativ.",
        who: "Er content manager",
      },
      {
        day: "Hela veckan",
        what: "Motorn fångar och läser nya klipp. Det som matchar er hamnar hos er content manager.",
        who: "Världsmotorn",
      },
    ],
  },

  onboarding: {
    eyebrow: "Komma igång",
    title: "Fyra steg innan första klippet",
    body: "Ingen självregistrering. Det börjar med ett samtal.",
    steps: [
      {
        title: "Samtal",
        body: "Ni berättar om er verksamhet och vad ni vill med TikTok. Vi berättar hur det funkar och om det passar er.",
      },
      {
        title: "Offert",
        body: "Ni får en offert med pris och startdatum. Godkänd offert och kort ger tillgång.",
      },
      {
        title: "Passform",
        body: "Er content manager går igenom vad ni har att filma med: vilka som kan vara med, delar av lokalen, tider, rekvisita och vad någon klarar framför kameran.",
      },
      {
        title: "Första platsen",
        body: "Planen fylls med de första koncepten. Första platsen får sin dag, sina alternativ, och ni filmar.",
      },
    ],
  },

  faq: {
    title: "Frågor om hur det funkar",
    items: [
      {
        q: "Måste vi följa konceptet exakt?",
        a: "Nej. Konceptet är en ritning. Känns en replik fel, byt den. Er content manager vill hellre veta vad som skavde än få ett stelt klipp.",
      },
      {
        q: "Vad händer om vi avböjer ett alternativ?",
        a: "Ni skriver varför, med några ord. Det gör att er content manager träffar bättre nästa gång.",
      },
      {
        q: "Hur ofta pratar vi med vår content manager?",
        a: "Det beror på paketet. Däremellan når ni er content manager direkt om något behöver ändras.",
      },
      {
        q: "Kan vi publicera egna klipp vid sidan av planen?",
        a: "Ja. De syns under Hur det gick, märkta som egna.",
      },
      {
        q: "Behöver vi köpa utrustning?",
        a: "Nej. En mobil räcker. Klippmallen i LeTrend-appen sköter klippningen.",
      },
    ],
  },
};
