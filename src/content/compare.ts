import type { ComparePage } from "./types";

export const comparePages: ComparePage[] = [
  {
    slug: "contentbyra",
    seo: {
      title: "Contentbyrå eller LeTrend? | LeTrend",
      description:
        "Jämför LeTrend med en contentbyrå: vem som filmar, var idéerna kommer ifrån, vad som ingår i priset och när en byrå är det bättre valet.",
    },
    nav: { label: "Jämfört med contentbyrå", blurb: "Samma idéarbete, ni håller i mobilen" },
    hero: {
      eyebrow: "jämförelse",
      title: "LeTrend jämfört med en contentbyrå",
      lede: "En byrå skickar en filmare. Hos oss filmar ni själva. Vi står för idéerna, manusen och planen. Så här ser skillnaden ut.",
      primary: { label: "Boka ett samtal", to: "/kom-igang" },
      secondary: { label: "Se priser", to: "/priser" },
    },
    them: "Contentbyrå",
    rows: [
      { label: "Vem filmar", them: "Byråns filmare, på plats hos er", us: "Ni, med mobilen och er personal" },
      { label: "Var idéerna kommer ifrån", them: "Byråns kreativa team", us: "Världsmotorn, valt av er content manager" },
      { label: "Hur tidigt ni får formaten", them: "Beror på byråns omvärldsbevakning", us: "Ofta innan de nått Sverige" },
      { label: "Redigering", them: "Byråns redigerare", us: "Klippmallen i LeTrend-appen" },
      { label: "Hur ofta det blir klipp", them: "Styrs av inspelningsdagarna", us: "Styrs av er takt, vecka för vecka" },
      { label: "Vem syns i bild", them: "Den ni och byrån kommer överens om", us: "Er personal, som de är" },
      { label: "Vad ni betalar för", them: "Strategi, idé, filmare, resor, utrustning och redigering", us: "Idéarbetet, planen och er content manager" },
      { label: "Bindningstid", them: "Beror på byrån", us: "Ingen, månadsvis kortbetalning" },
    ],
    whenThem: {
      title: "När en byrå är rätt val",
      items: [
        "Ni behöver en reklamfilm med ljussättning och regi",
        "Ingen i personalen vill stå framför kameran",
        "Materialet ska vara klart ett bestämt datum för en kampanj",
        "Klippen ska bära betald annonsering med höga bildkrav",
      ],
    },
    whenUs: {
      title: "När LeTrend passar bättre",
      items: [
        "Ni vill synas regelbundet, vecka efter vecka",
        "Det finns personer i personalen som fungerar framför kameran",
        "Klippen ska kännas som ert ställe, inte som en produktion",
        "Ni vill ha idéarbetet och planen utan inspelningsdagarna",
      ],
    },
    cost: {
      eyebrow: "kostnad",
      title: "Varför det kostar mindre",
      body: "En byrå tar betalt för hela kedjan: strategi, idé, filmare på plats, resor, utrustning och redigering. Hos oss filmar ni själva och mallen klipper. Det dyraste ledet försvinner. Idéarbetet och planen blir kvar.",
    },
    faq: [
      {
        q: "Är LeTrend en TikTok-byrå?",
        a: "Inte i vanlig mening. Vi kommer aldrig ut och filmar. Vi väljer vad ni ska filma, skriver koncepten och sköter planen. Ni spelar in med klippmallar.",
      },
      {
        q: "Blir klippen sämre när vi filmar själva?",
        a: "Bilden blir en mobilbild, precis som nästan allt i flödet ser ut. Klippningen sköter mallen, så tempot blir rätt.",
      },
      {
        q: "Kan vi ha en byrå och LeTrend samtidigt?",
        a: "Ja. Låt byrån göra kampanjfilmen. Låt LeTrend hålla kontot igång mellan kampanjerna.",
      },
    ],
  },
  {
    slug: "gora-sjalv",
    seo: {
      title: "Göra TikTok själv eller med LeTrend? | LeTrend",
      description:
        "Ni filmar själva i båda fallen. Skillnaden är vem som hittar idéerna, skriver manusen och håller i planen när det är fullt i lokalen.",
    },
    nav: { label: "Jämfört med att göra själv", blurb: "När det räcker, och när det inte gör det" },
    hero: {
      eyebrow: "jämförelse",
      title: "Göra TikTok själv eller med LeTrend",
      lede: "Ni filmar själva i båda fallen. Skillnaden är om någon vet vad som ska filmas och om planen håller när det är stressigt i lokalen.",
      primary: { label: "Boka ett samtal", to: "/kom-igang" },
      secondary: { label: "Så funkar det", to: "/sa-funkar-det" },
    },
    them: "Göra själv",
    rows: [
      { label: "Vem filmar", them: "Ni", us: "Ni" },
      { label: "Var idéerna kommer ifrån", them: "Det någon sett i sitt eget flöde", us: "Klipp som nyss fungerat, ofta i andra länder" },
      { label: "När ni ser en trend", them: "När den redan syns i svenska flöden", us: "Tidigt, från andra marknader" },
      { label: "Manus", them: "Improviseras eller skrivs kvällen innan", us: "Scen för scen, med repliker och text i bild" },
      { label: "Redigering", them: "Den som kan, om någon kan", us: "Klippmallen håller scenlängderna" },
      { label: "Planering", them: "Den som har tid den veckan", us: "Planen med platser, dagar och alternativ" },
      { label: "När det är fullt i lokalen", them: "TikTok är det första som stryks", us: "Ett alternativ som går snabbare att filma" },
      { label: "Vad det kostar", them: "Personalens tid för idéer, manus och klippning", us: "En månadsavgift och tiden det tar att filma" },
    ],
    whenThem: {
      title: "När det är bättre att göra själv",
      items: [
        "Någon i personalen lever på TikTok och vet vad som bär",
        "Den personen har tid avsatt varje vecka",
        "Ni är nöjda med hur kontot går",
        "Ni klarar planeringen och vill hålla nere fasta kostnader",
      ],
    },
    whenUs: {
      title: "När LeTrend passar bättre",
      items: [
        "Idéerna tar slut efter några veckor",
        "Den som kunde TikTok har slutat",
        "Ni hinner filma men hinner inte tänka ut vad",
        "Klippen blir av men ser ut som alla andras",
      ],
    },
    cost: {
      eyebrow: "kostnad",
      title: "Det som kostar mest är tiden",
      body: "Att göra själv kostar timmar: hitta idéer, skriva manus, filma, klippa. Med LeTrend är idéerna och planen klara när ni tar fram mobilen. Mallen klipper. Kvar hos er är inspelningen.",
    },
    faq: [
      {
        q: "Kan vi inte bara kolla vad som trendar och göra det?",
        a: "Jo. Men det som syns i alla svenska flöden är ofta förbrukat när ni hinner filma det. Vi letar där något nyss fungerat och publiken här inte har sett det.",
      },
      {
        q: "Hur mycket av vår tid tar det med LeTrend?",
        a: "Inspelningen, och att välja alternativ i planen. Idéletande och manus ligger hos oss. Klippningen i mallen.",
      },
      {
        q: "Kan vi börja själva och ta hjälp senare?",
        a: "Ja. Har ni redan klipp ute går er content manager igenom dem vid starten.",
      },
    ],
  },
  {
    slug: "ugc-kreatorer",
    seo: {
      title: "UGC-kreatörer eller LeTrend? | LeTrend",
      description:
        "En UGC-kreatör ger räckvidd i någon annans kanal. LeTrend hjälper er bygga er egen. Jämför vem som syns, vems konto det är och vad det kostar.",
    },
    nav: { label: "Jämfört med UGC-kreatörer", blurb: "Någon annans kanal eller er egen" },
    hero: {
      eyebrow: "jämförelse",
      title: "UGC-kreatörer eller egen TikTok med LeTrend",
      lede: "En kreatör gör klipp om er, ofta i sin egen kanal. Med LeTrend gör ni klippen själva, på ert konto, med era personer. Båda kan vara rätt val.",
      primary: { label: "Boka ett samtal", to: "/kom-igang" },
      secondary: { label: "Så funkar det", to: "/sa-funkar-det" },
    },
    them: "UGC-kreatörer",
    rows: [
      { label: "Vem syns i bild", them: "Kreatören", us: "Er personal" },
      { label: "Vems konto", them: "Ofta kreatörens, ibland ert", us: "Ert" },
      { label: "Vem publiken lär känna", them: "Kreatören", us: "Era personer, klipp för klipp" },
      { label: "Hur ofta", them: "Per beställning", us: "Varje vecka, enligt er takt" },
      { label: "Idéerna", them: "Kreatörens, utifrån en brief", us: "Er content manager, ur Världsmotorn" },
      { label: "Vad som finns kvar efteråt", them: "Klippen ni har rätt att använda", us: "Ert konto med alla era klipp" },
      { label: "Vad ni betalar för", them: "Kreatörens tid och publik", us: "Idéarbetet, planen och er content manager" },
    ],
    whenThem: {
      title: "När UGC-kreatörer är rätt val",
      items: [
        "Ni vill nå en publik som redan följer en viss person",
        "Ni öppnar och vill att många hör om det en viss vecka",
        "Ni behöver klipp till annonser med en ny röst",
        "Ingen i personalen vill vara med i bild",
      ],
    },
    whenUs: {
      title: "När LeTrend passar bättre",
      items: [
        "Ni vill bygga ett konto som är ert",
        "Gästerna ska känna igen personerna när de kliver in",
        "Ni vill synas varje vecka, inte bara under kampanjer",
        "Relationen till publiken ska byggas över många klipp",
      ],
    },
    cost: {
      eyebrow: "kostnad",
      title: "Varför kostnaden ser annorlunda ut",
      body: "En kreatör tar betalt per uppdrag och för sin publik. Hos oss betalar ni för idéerna, planen och er content manager. Ni filmar själva så ofta takten säger. Fler klipp kostar ingen ny beställning.",
    },
    faq: [
      {
        q: "Vad är UGC?",
        a: "UGC står för user generated content. I dag betyder det oftast att en kreatör får betalt för att göra klipp om ett ställe, ofta i sin egen kanal.",
      },
      {
        q: "Kan vi använda både UGC och LeTrend?",
        a: "Ja. Låt en kreatör ge en puff i sin kanal. Låt LeTrend hålla ert eget konto igång veckan efter.",
      },
      {
        q: "Är det inte enklare att låta någon annan synas?",
        a: "Jo. Men det är er personal gästerna möter i lokalen. Har de sett samma ansikten i flödet känns stället bekant redan i dörren.",
      },
    ],
  },
];
