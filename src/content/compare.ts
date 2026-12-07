import type { ComparePage } from "./types";

export const comparePages: ComparePage[] = [
  {
    slug: "contentbyra",
    seo: {
      title: "Contentbyrå eller LeTrend för TikTok | LeTrend",
      description:
        "Så skiljer sig LeTrend från en contentbyrå eller TikTok-byrå: vem som filmar, vem som väljer idéerna, vad ni betalar för och när en byrå är rätt val.",
    },
    nav: { label: "Jämfört med contentbyrå", blurb: "Samma hantverk, ni håller i mobilen" },
    hero: {
      eyebrow: "Jämförelse",
      title: "LeTrend jämfört med en contentbyrå",
      lede: "En contentbyrå filmar åt er. Hos oss filmar ni själva, och vi står för idéerna, manusen och planen. Så här skiljer det sig i praktiken.",
      primary: { label: "Boka ett samtal", to: "/kom-igang" },
      secondary: { label: "Se priser", to: "/priser" },
    },
    them: "Contentbyrå",
    rows: [
      { label: "Vem filmar", them: "Byråns filmare, på plats hos er", us: "Ni, med mobilen och er egen personal" },
      { label: "Vem tar fram idéerna", them: "Byråns kreativa team", us: "Er content manager, med Världsmotorn som underlag" },
      { label: "Var idéerna kommer ifrån", them: "Byråns erfarenhet och omvärldsbevakning", us: "Klipp som nyss fungerat, ofta i andra länder" },
      { label: "Redigering", them: "Byråns redigerare", us: "Klippmallen i LeTrend-appen" },
      { label: "Hur ofta det blir klipp", them: "Styrs av inspelningsdagarna", us: "Styrs av er takt, vecka för vecka" },
      { label: "Vem syns i bild", them: "Den ni och byrån kommer överens om", us: "Er personal, som de är" },
      { label: "Vad ni betalar för", them: "Strategi, idé, filmare, resor, utrustning och redigering", us: "Idéarbetet, planen och er content manager" },
      { label: "Bindningstid", them: "Beror på byrån", us: "Ingen, månadsvis kortbetalning" },
    ],
    whenThem: {
      title: "När en byrå är rätt val",
      items: [
        "Ni vill ha en reklamfilm med ljus, foto och regi",
        "Ingen i personalen vill stå framför kameran",
        "Ni behöver färdigt material till en kampanj ett bestämt datum",
        "Klippen ska bära betald annonsering med höga krav på bild",
      ],
    },
    whenUs: {
      title: "När LeTrend passar bättre",
      items: [
        "Ni vill synas regelbundet, vecka efter vecka",
        "Det finns personer i personalen som är roliga att titta på",
        "Klippen ska kännas som ert ställe",
        "Ni vill ha idéarbetet utan inspelningsdagarna",
      ],
    },
    cost: {
      eyebrow: "Kostnad",
      title: "Varför det kostar mindre",
      body: "En byrå tar betalt för hela kedjan: strategi, idé, filmare på plats, resor, utrustning och redigering. Hos oss filmar ni själva och mallen klipper. Det dyraste ledet försvinner, idéarbetet och planen blir kvar.",
    },
    faq: [
      {
        q: "Är LeTrend en TikTok-byrå?",
        a: "Inte i vanlig mening. Vi kommer inte ut och filmar. Vi väljer vad ni ska filma, skriver koncepten och håller i planen, och ni spelar in med klippmallar.",
      },
      {
        q: "Blir klippen sämre när vi filmar själva?",
        a: "Bilden blir en mobilbild, och det är så nästan allt i flödet ser ut. Klippningen sköter mallen, så tempot blir rätt.",
      },
      {
        q: "Kan vi ha både en byrå och LeTrend?",
        a: "Ja. Låt byrån göra kampanjfilmen och använd LeTrend för klippen som ska ut varje vecka.",
      },
    ],
  },
  {
    slug: "gora-sjalv",
    seo: {
      title: "Göra TikTok själv eller med LeTrend | LeTrend",
      description:
        "Göra TikTok själv eller ta hjälp av LeTrend? En jämförelse av idéer, planering, redigering och tid, och när det faktiskt är bättre att göra själv.",
    },
    nav: { label: "Jämfört med att göra själv", blurb: "När det räcker, och när det inte gör det" },
    hero: {
      eyebrow: "Jämförelse",
      title: "Göra TikTok själv eller med LeTrend",
      lede: "Ni filmar själva i båda fallen. Skillnaden är vem som vet vad som ska filmas, och om någon håller i planen när det är fullt i lokalen.",
      primary: { label: "Boka ett samtal", to: "/kom-igang" },
      secondary: { label: "Så funkar det", to: "/sa-funkar-det" },
    },
    them: "Göra själv",
    rows: [
      { label: "Vem filmar", them: "Ni", us: "Ni" },
      { label: "Var idéerna kommer ifrån", them: "Det någon i personalen sett i sitt flöde", us: "Klipp som nyss fungerat, ofta i andra länder" },
      { label: "När ni ser en trend", them: "När den redan syns i svenska flöden", us: "Tidigt, från andra marknader" },
      { label: "Manus", them: "Improviseras eller skrivs kvällen innan", us: "Scen för scen, med repliker och text i bild" },
      { label: "Redigering", them: "Någon som kan, eller ingen alls", us: "Klippmallen håller scenlängderna" },
      { label: "Planering", them: "Den som har tid den veckan", us: "Planen med platser, dagar och alternativ" },
      { label: "När det är fullt i lokalen", them: "TikTok är det första som ryker", us: "Ett alternativ som går fortare att filma" },
      { label: "Vad det kostar", them: "Personalens tid för idéer, manus och klippning", us: "En månadsavgift, och tiden det tar att filma" },
    ],
    whenThem: {
      title: "När det är bättre att göra själv",
      items: [
        "Någon i personalen lever redan på TikTok och vet vad som fungerar",
        "Den personen har tid avsatt för det, varje vecka",
        "Ni är nöjda med hur kontot går och vill bara fortsätta",
        "Ni klarar planeringen själva och vill hålla nere fasta kostnader",
      ],
    },
    whenUs: {
      title: "När LeTrend passar bättre",
      items: [
        "Idéerna tar slut efter några veckor",
        "Den som kunde TikTok har slutat",
        "Ni hinner filma men inte tänka ut vad",
        "Klippen blir av men ser ut som alla andras",
      ],
    },
    cost: {
      eyebrow: "Kostnad",
      title: "Det som kostar mest är tiden",
      body: "Att göra själv kostar timmar: leta idéer, skriva, filma, redigera. Med LeTrend är idéerna och planen klara när ni öppnar mobilen, och mallen klipper. Kvar hos er är inspelningen.",
    },
    faq: [
      {
        q: "Kan vi inte bara kolla vad som trendar och göra samma sak?",
        a: "Jo, och det gör många. Det som syns i alla svenska flöden är dock ofta förbrukat när ni hinner filma det. Vi letar där något nyss fungerat och publiken här inte sett det än.",
      },
      {
        q: "Hur mycket tid tar TikTok för oss med LeTrend?",
        a: "Inspelningen, och att välja alternativ i planen. Idéletandet och manusen ligger hos oss, klippningen i mallen.",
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
      title: "UGC-kreatörer eller LeTrend för TikTok | LeTrend",
      description:
        "UGC-kreatörer ger räckvidd i någon annans kanal. LeTrend hjälper er att bygga er egen. Jämför vem som syns, vems konto det är och vad ni betalar för.",
    },
    nav: { label: "Jämfört med UGC-kreatörer", blurb: "Någon annans kanal eller er egen" },
    hero: {
      eyebrow: "Jämförelse",
      title: "UGC-kreatörer eller egen TikTok med LeTrend",
      lede: "En UGC-kreatör gör klipp om er, ofta i sin egen kanal. Med LeTrend gör ni klippen själva, på ert konto, med era personer. Båda kan vara rätt.",
      primary: { label: "Boka ett samtal", to: "/kom-igang" },
      secondary: { label: "Så funkar det", to: "/sa-funkar-det" },
    },
    them: "UGC-kreatörer",
    rows: [
      { label: "Vem syns i bild", them: "Kreatören", us: "Er personal" },
      { label: "Vems konto", them: "Ofta kreatörens, ibland ert", us: "Ert" },
      { label: "Vem publiken lär känna", them: "Kreatören", us: "Era personer, klipp för klipp" },
      { label: "Hur ofta", them: "Per beställning", us: "Varje vecka, enligt er takt" },
      { label: "Idéerna", them: "Kreatörens egna, utifrån en brief", us: "Er content manager, ur biblioteket" },
      { label: "Vad som finns kvar efteråt", them: "Klippen ni har rätt att använda", us: "Ert konto och era klipp" },
      { label: "Vad ni betalar för", them: "Kreatörens tid och publik", us: "Idéarbetet, planen och er content manager" },
    ],
    whenThem: {
      title: "När UGC-kreatörer är rätt val",
      items: [
        "Ni vill nå en publik som redan följer någon annan",
        "Ni öppnar och vill att många ska höra om det en viss vecka",
        "Ni behöver klipp till annonser med en ny röst",
        "Ingen i personalen vill vara med i bild",
      ],
    },
    whenUs: {
      title: "När LeTrend passar bättre",
      items: [
        "Ni vill bygga ett konto som är ert",
        "Gästerna ska känna igen personerna när de kommer in",
        "Ni vill synas varje vecka, också utanför kampanjer",
        "Relationen ska byggas över många klipp",
      ],
    },
    cost: {
      eyebrow: "Kostnad",
      title: "Varför kostnaden ser annorlunda ut",
      body: "En kreatör tar betalt per uppdrag och för sin publik. Hos oss betalar ni för idéerna, planen och er content manager, och ni filmar själva så ofta takten säger. Fler klipp betyder ingen ny beställning.",
    },
    faq: [
      {
        q: "Vad är UGC?",
        a: "UGC står för user generated content, klipp som ser ut att vara gjorda av vanliga användare. I dag betyder det oftast att en kreatör får betalt för att göra klipp om ett ställe.",
      },
      {
        q: "Kan vi använda både UGC och LeTrend?",
        a: "Ja. En kreatör kan ge en puff i en annan kanal. LeTrend håller ert eget konto igång veckan efter.",
      },
      {
        q: "Är det inte enklare att låta någon annan synas?",
        a: "Enklare, ja. Men det är er personal gästerna möter i lokalen. Har de sett samma ansikten i flödet känns stället bekant redan i dörren.",
      },
    ],
  },
];
