// OBS: startpriset i gruppen Pris och betalning följer de preliminära priserna i pricing.ts.
import type { FaqContent } from "./types";

export const faqPage: FaqContent = {
  seo: {
    title: "Vanliga frågor om TikTok för restauranger | LeTrend",
    description:
      "Svar på vanliga frågor om LeTrend: hur tjänsten fungerar, hur lång tid inspelningen tar, var idéerna kommer ifrån, vad det kostar och hur ni kommer igång.",
  },

  hero: {
    eyebrow: "Frågor",
    title: "Vanliga frågor om TikTok med LeTrend",
    lede: "Hittar ni inte svaret här, ta det i ett samtal.",
    primary: { label: "Boka ett samtal", to: "/kom-igang" },
  },

  groups: [
    {
      title: "Om tjänsten",
      items: [
        {
          q: "Vad gör LeTrend?",
          a: "Vi hjälper restauranger, kaféer och barer att göra TikTok-klipp som fungerar. Vi väljer vad som ska filmas och beskriver det scen för scen. Ni spelar in med mobilen.",
        },
        {
          q: "Är LeTrend en TikTok-byrå?",
          a: "Delvis. Vi gör idéarbetet och planen, som en byrå. Inspelning och klippning gör ni själva, med klippmallar i LeTrend-appen.",
        },
        {
          q: "Vad är en content manager?",
          a: "En person hos oss som ansvarar för just er. Er content manager hittar klipp som fungerar, gör dem till koncept för er och lägger dem i er plan.",
        },
        {
          q: "Vad är Världsmotorn?",
          a: "Vårt system för att samla och läsa klipp som redan fungerar, ofta i andra länder. AI läser klippen och en människa godkänner allt innan det når er.",
        },
        {
          q: "Passar det andra än restauranger?",
          a: "Vi arbetar med restauranger, kaféer och barer, också mindre kedjor. Det är där vi kan formaten.",
        },
        {
          q: "Lovar ni fler följare?",
          a: "Nej. Vi lovar det vi gör: koncept som bygger på klipp som redan fungerat, en plan och uppföljning. Vad algoritmen gör kan ingen lova.",
        },
      ],
    },
    {
      title: "Inspelning och tid",
      items: [
        {
          q: "Hur lång tid tar det att spela in ett klipp?",
          a: "Det beror på konceptet. Ni vet vad som ska spelas in innan ni börjar, och konceptet visar hur många som behöver vara med och ungefär hur lång tid det tar.",
        },
        {
          q: "Behöver vi någon utrustning?",
          a: "En mobil räcker. Klippmallen i LeTrend-appen tar hand om klippningen.",
        },
        {
          q: "Ingen hos oss vill vara med i bild. Funkar det ändå?",
          a: "Er content manager vet vad var och en klarar och väljer koncept efter det. Den som inte vill prata kan stå för minen.",
        },
        {
          q: "Måste vi kunna redigera?",
          a: "Nej. Klippmallen håller scenlängderna och visar vad som ska spelas in i varje scen. Klippet blir välklippt utan att någon redigerar.",
        },
        {
          q: "Vem publicerar klippen?",
          a: "Ni, på ert eget konto. Det ni publicerar syns sedan under Hur det gick.",
        },
        {
          q: "Vad händer om vi inte hinner filma en vecka?",
          a: "Platsen ligger kvar i planen. Er content manager hjälper er att komma ikapp eller ändra takten.",
        },
      ],
    },
    {
      title: "Idéer och originalitet",
      items: [
        {
          q: "Var kommer idéerna ifrån?",
          a: "Från klipp som redan fungerat, ofta i andra länder. Världsmotorn samlar och läser dem. Er content manager väljer och skriver om.",
        },
        {
          q: "Kopierar ni andras TikTok-klipp?",
          a: "Vi lånar idén: premissen, strukturen, rytmen. Vi laddar aldrig upp någon annans klipp och klipper aldrig in andras bilder. Ni spelar in allt på nytt.",
        },
        {
          q: "Använder ni AI för att göra klippen?",
          a: "Nej. AI läser och sorterar klipp åt oss. Varje klipp ni publicerar spelas in av er. Ingen AI-genererad bild och ingen AI-röst.",
        },
        {
          q: "Följer ni TikTok-trender?",
          a: "Vi letar tidigt. Ett format som redan synts i varje svenskt flöde är förbrukat, så vi letar där något nyss fungerat och publiken här inte sett det än.",
        },
        {
          q: "Kan vi säga nej till ett koncept?",
          a: "Ja. Avböj och säg varför. Varje plats har ett till tre alternativ, och det ni säger hjälper er content manager att träffa bättre.",
        },
      ],
    },
    {
      title: "Pris och betalning",
      items: [
        {
          q: "Vad kostar LeTrend?",
          a: "Paketen börjar på 4 999 kr i månaden exklusive moms. Priset följer takten och hur mycket vi anpassar. Ert pris står i offerten ni får efter samtalet.",
        },
        {
          q: "Finns det bindningstid?",
          a: "Nej. Ni betalar månadsvis med kort, utan bindningstid.",
        },
        {
          q: "Kan vi betala med faktura?",
          a: "Nej. Betalningen sker med kort, månad för månad.",
        },
        {
          q: "Varför är det billigare än en contentbyrå?",
          a: "Ni filmar själva och klipper med mallen. Filmare på plats, resor, utrustning och redigering är det dyraste hos en byrå, och det ledet försvinner. Idéarbetet och planen blir kvar.",
        },
        {
          q: "Kan vi registrera oss direkt på sajten?",
          a: "Nej. Det börjar med ett samtal. Sedan får ni en offert med pris och startdatum.",
        },
      ],
    },
    {
      title: "Komma igång",
      items: [
        {
          q: "Hur kommer vi igång?",
          a: "Boka ett samtal. Ni får en offert, och när den är godkänd och kortet inlagt får ni tillgång.",
        },
        {
          q: "Hur snart kan vi börja?",
          a: "Startdatumet står i offerten. Vi sätter det tillsammans efter samtalet.",
        },
        {
          q: "Vad behöver vi förbereda?",
          a: "Inte mycket. Fundera på vilka som kan vara med i klippen och vilka delar av lokalen som går att filma i. Resten går vi igenom med er.",
        },
        {
          q: "Funkar det för en kedja med flera ställen?",
          a: "Ja. Det största paketet är byggt för flera enheter och konton. Priset sätts i offerten.",
        },
      ],
    },
  ],
};
