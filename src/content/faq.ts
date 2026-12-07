// OBS: startpriset i gruppen Pris och betalning följer de preliminära priserna i pricing.ts.
import type { FaqContent } from "./types";

export const faqPage: FaqContent = {
  seo: {
    title: "Vanliga frågor om TikTok för restauranger | LeTrend",
    description:
      "Svar på vanliga frågor om LeTrend: hur det fungerar, vad det tar för tid, var idéerna kommer ifrån, vad det kostar och hur ni börjar.",
  },

  hero: {
    eyebrow: "frågor och svar",
    title: "Vanliga frågor om TikTok med LeTrend",
    lede: "Saknar ni svaret här, ta det i samtalet.",
    primary: { label: "Boka ett samtal", to: "/kom-igang" },
  },

  groups: [
    {
      title: "Om tjänsten",
      items: [
        {
          q: "Vad gör LeTrend?",
          a: "Vi hjälper restauranger, kaféer och barer att göra TikTok-klipp som fungerar. Vi väljer vad som ska filmas, beskriver det scen för scen och håller ordning på planen. Ni spelar in med mobilen.",
        },
        {
          q: "Är LeTrend en TikTok-byrå?",
          a: "Vi gör idéarbetet och planen, som en byrå. Inspelning och klippning gör ni själva med klippmallar i LeTrend-appen. Ingen filmare kommer ut.",
        },
        {
          q: "Vad är en content manager?",
          a: "En person hos oss som ansvarar för just er. Er content manager hittar klipp som fungerar, skriver om dem till koncept för er och lägger dem i er plan.",
        },
        {
          q: "Vad är Världsmotorn?",
          a: "Vårt system för att samla och läsa klipp som redan fungerar, ofta i andra länder. AI läser klippen. En människa godkänner allt innan det når er.",
        },
        {
          q: "Fungerar det för andra branscher?",
          a: "Vi arbetar med restauranger, kaféer och barer, också mindre kedjor. Det är där vi kan formaten.",
        },
        {
          q: "Lovar ni fler följare eller mer räckvidd?",
          a: "Nej. Vi lovar det vi gör: koncept som bygger på klipp som redan fungerat, en plan och uppföljning. Vad algoritmen levererar kan ingen lova.",
        },
      ],
    },
    {
      title: "Inspelning och tid",
      items: [
        {
          q: "Hur lång tid tar inspelningen?",
          a: "Det beror på konceptet. Ni vet vad som ska spelas in innan ni börjar, och konceptet visar hur många som behöver vara med och ungefär hur lång tid det tar.",
        },
        {
          q: "Behöver vi köpa utrustning?",
          a: "En mobil räcker. Klippmallen i LeTrend-appen sköter klippningen.",
        },
        {
          q: "Ingen hos oss vill vara med i bild. Funkar det?",
          a: "Er content manager vet vad var och en klarar och väljer koncept därefter. Den som inte vill prata kan stå för minen.",
        },
        {
          q: "Måste vi kunna redigera?",
          a: "Nej. Klippmallen håller scenlängderna och visar vad som ska spelas in i varje scen. Klippet blir välklippt utan att någon redigerar.",
        },
        {
          q: "Vem publicerar klippen?",
          a: "Ni, på ert eget TikTok-konto. Det ni publicerar syns sedan under Hur det gick.",
        },
        {
          q: "Vad händer om vi inte hinner en vecka?",
          a: "Platsen ligger kvar i planen. Er content manager hjälper er att komma ikapp eller justera takten.",
        },
      ],
    },
    {
      title: "Idéer och originalitet",
      items: [
        {
          q: "Var kommer idéerna ifrån?",
          a: "Från klipp som redan fungerat, ofta i andra länder. Världsmotorn samlar och läser dem. Er content manager väljer ut och skriver om.",
        },
        {
          q: "Kopierar ni andras klipp?",
          a: "Vi tar idén: premissen, strukturen, rytmen. Vi laddar aldrig upp någon annans klipp och klipper aldrig in andras bilder. Allt spelas in på nytt av er.",
        },
        {
          q: "Använder ni AI för att göra klippen?",
          a: "Nej. AI läser och sorterar klipp åt oss. Varje klipp ni publicerar spelas in av er, i er lokal. Ingen AI-genererad bild och ingen AI-röst i det som publiceras.",
        },
        {
          q: "Följer ni TikTok-trender?",
          a: "Vi letar tidigt. Ett format som redan synts i varje svenskt flöde är förbrukat. Vi letar där något nyss fungerat och publiken här inte har sett det.",
        },
        {
          q: "Kan vi säga nej till ett koncept?",
          a: "Ja. Avböj och skriv varför. Varje plats har ett till tre alternativ, och det ni säger hjälper er content manager att välja bättre nästa gång.",
        },
      ],
    },
    {
      title: "Pris och betalning",
      items: [
        {
          q: "Vad kostar det?",
          a: "Lugn kostar 2 999 kr i månaden, Stadig 4 999 kr. Tät prissätts i offert. Alla priser exklusive moms, ingen bindningstid.",
        },
        {
          q: "Finns det bindningstid?",
          a: "Nej. Ni betalar månadsvis med kort. Avsluta när ni vill.",
        },
        {
          q: "Kan vi betala med faktura?",
          a: "Nej. Kortbetalning, månad för månad.",
        },
        {
          q: "Varför kostar det mindre än en byrå?",
          a: "Ni filmar själva och klipper med mallen. Filmare på plats, resor, utrustning och redigering är det dyraste hos en byrå. Det ledet försvinner. Idéarbetet och planen blir kvar.",
        },
        {
          q: "Kan vi registrera oss direkt?",
          a: "Nej. Det börjar med ett samtal. Sedan får ni en offert med pris och startdatum.",
        },
      ],
    },
    {
      title: "Komma igång",
      items: [
        {
          q: "Hur kommer vi igång?",
          a: "Boka ett samtal. Ni får en offert, och när den är godkänd och kortet inlagt öppnas appen.",
        },
        {
          q: "Hur snabbt kan vi börja?",
          a: "Startdatumet står i offerten. Vi sätter det tillsammans efter samtalet.",
        },
        {
          q: "Vad behöver vi ha klart innan?",
          a: "Fundera på vilka som kan vara med i bild och vilka delar av lokalen som går att filma i. Resten går vi igenom.",
        },
        {
          q: "Fungerar det för en kedja med flera ställen?",
          a: "Ja. Tät är byggt för flera enheter och konton. Priset sätts i offert efter ett samtal.",
        },
      ],
    },
  ],
};
