import type { PlatformContent } from "./types";

export const platform: PlatformContent = {
  seo: {
    title: "Plattformen för TikTok-klipp | LeTrend",
    description:
      "LeTrends plattform samlar plan, koncept, inspelning och uppföljning i mobilen. Bakom varje skärm arbetar en content manager med Världsmotorn.",
  },
  hero: {
    eyebrow: "Plattformen",
    title: "Plattformen som gör filmningen enkel",
    lede:
      "I mobilen ser ni vad som ska filmas och hur det gick. Bakom det jobbar er content manager i sin studio, med Världsmotorn under ytan.",
    primary: { label: "Boka ett samtal", to: "/kom-igang" },
    secondary: { label: "Så funkar det", to: "/sa-funkar-det" },
  },
  surfaces: {
    eyebrow: "Tre ytor",
    title: "Litet för er, stort bakom",
    body: "Det ni ser i mobilen är avsiktligt litet. Jobbet som fyller det sker på andra ställen.",
    items: [
      {
        tag: "För er",
        title: "Er sida i mobilen",
        body: "Planen, nästa koncept och era publicerade klipp. Öppna, se vad som ska filmas, tryck er vidare till klippmallen.",
      },
      {
        tag: "För er content manager",
        title: "Content managerns studio",
        body: "Här letar er content manager i biblioteket, gör klipp till koncept och lägger dem i er plan.",
      },
      {
        tag: "Under ytan",
        title: "Världsmotorn",
        body: "Samlar klipp som redan fungerar, ofta i andra länder, och läser ut vad som händer i dem. En modell föreslår, en människa godkänner.",
      },
    ],
  },
  modulesHeading: {
    eyebrow: "Delarna",
    title: "Fem delar, en sida i mobilen",
    body: "Varje del har en egen sida. Börja med det som skaver mest hos er.",
  },
  principles: {
    eyebrow: "Så är det byggt",
    title: "Fyra saker vi håller hårt på",
    items: [
      {
        title: "Ni fyller inte i formulär",
        body: "Allt finns på plats när ni öppnar appen. Förarbetet gör er content manager och motorn.",
      },
      {
        title: "Första alternativet är förslaget",
        body: "Varje plats har ett till tre alternativ. Det första är det vi tror på. De andra finns för dagar när förutsättningarna ändras.",
      },
      {
        title: "En människa säger ja",
        body: "Motorn föreslår. Er content manager läser, bedömer och godkänner. Inget koncept når er utan att en människa har sagt ja.",
      },
      {
        title: "Siffrorna är era egna",
        body: "Hur det gick visar vad era klipp faktiskt fick. Vi räknar inte fram mått som inte finns.",
      },
    ],
  },
  faq: {
    title: "Frågor om plattformen",
    items: [
      {
        q: "Behöver vi kunna redigera klipp?",
        a: "Nej. Klippmallen håller scenlängderna. Ni spelar in scen för scen och mallen sätter ihop klippet.",
      },
      {
        q: "Vem bestämmer vad vi filmar?",
        a: "Er content manager föreslår, ni väljer. Avböjer ni en plats skriver ni varför, och er content manager tar med sig det till nästa förslag.",
      },
      {
        q: "Är det AI som gör klippen?",
        a: "Nej. Varje klipp spelas in av er, i er lokal. AI används för att läsa klippen i biblioteket. Vi gör inga AI-genererade klipp och använder ingen AI-röst i det som publiceras.",
      },
      {
        q: "Hur kommer vi igång med appen?",
        a: "Vid starten visar er content manager hur ni öppnar koncept och klippmallar. Sedan finns allt i mobilen.",
      },
    ],
  },
  features: [
    {
      slug: "planen",
      seo: {
        title: "Planen: innehållsplan för TikTok | LeTrend",
        description:
          "Planen visar vad ni ska filma nu, vad som kommer härnäst och vad som är gjort. Varje plats har en dag och ett till tre alternativ att välja mellan.",
      },
      nav: { label: "Planen", blurb: "Vad som ska filmas, och när" },
      hero: {
        eyebrow: "Planen",
        title: "Innehållsplan för TikTok, vecka för vecka",
        lede: "En rad av platser. En är nu, kommande ligger framför, gjorda bakom. Nästa sak att filma står alltid överst.",
        primary: { label: "Boka ett samtal", to: "/kom-igang" },
        secondary: { label: "Se hur ett koncept ser ut", to: "/plattformen/koncept" },
      },
      mock: "plan",
      sections: [
        {
          title: "Platser, dagar och takt",
          body: "Takten följer de veckodagar ni publicerar. Varje plats i planen får en av de dagarna och ett koncept att filma.",
          bullets: [
            "Nu: det som ska filmas härnäst",
            "Kommande: det som väntar",
            "Gjort: det ni redan publicerat",
          ],
        },
        {
          title: "Ett till tre alternativ",
          body: "Första alternativet är det vi tror mest på. Är ni färre i tjänst finns det ofta ett annat som kräver mindre.",
        },
        {
          title: "Välj eller avböj",
          body: "Ni väljer ett alternativ, eller avböjer med en rad om varför. ”Kocken är ledig” räcker. Er content manager tar med sig det framåt.",
        },
      ],
      replaces: {
        title: "Det här slipper ni",
        items: [
          "Gruppchatten där alla idéer drunknar",
          "Kalkylarket som ingen öppnat sedan vecka två",
          "Frågan vid stängning om vad ni ska lägga upp",
          "Kylskåpslappen med grejer ingen hann med",
        ],
      },
      faq: [
        {
          q: "Hur ofta ska vi publicera på TikTok?",
          a: "Det bestämmer vi tillsammans vid starten. Takten ska gå att hålla en vanlig vecka, också när någon är sjuk.",
        },
        {
          q: "Vad händer om vi missar en dag?",
          a: "Säg till er content manager, så läggs planen om. Det finns ofta ett alternativ som går fortare att filma.",
        },
        {
          q: "Kan vi lägga upp egna klipp vid sidan av planen?",
          a: "Ja. De syns under Hur det gick, märkta som egna. Har ni en idé ni vill ha hjälp med, ta den med er content manager.",
        },
      ],
    },
    {
      slug: "koncept",
      seo: {
        title: "TikTok-koncept scen för scen | LeTrend",
        description:
          "Varje koncept beskriver klippet scen för scen: roll, längd, vad som syns, repliker och text i bild. Anpassat för er lokal och er personal.",
      },
      nav: { label: "Koncept", blurb: "Klippet beskrivet scen för scen" },
      hero: {
        eyebrow: "Koncept",
        title: "TikTok-koncept, skrivna scen för scen",
        lede: "Ett koncept säger vad som händer, varför det fungerar och vilka scener ni spelar in. Skrivet för er lokal, er personal och ert sätt att prata.",
        primary: { label: "Boka ett samtal", to: "/kom-igang" },
        secondary: { label: "Se exempel", to: "/exempel" },
      },
      mock: "koncept",
      sections: [
        {
          title: "Varje scen har en roll",
          body: "Rollen säger vad scenen gör för klippet. Till det kommer en längd, vad som syns i bild, repliker och text.",
          bullets: [
            "Krok: det som får tittaren att stanna",
            "Upplägg: vad som pågår",
            "Vändning: det som ändrar riktningen",
            "Poäng: där skämtet eller insikten landar",
            "Avslut: hur klippet släpper",
          ],
        },
        {
          title: "Anpassat för er",
          body: "Konceptet utgår från er passform: hur många som kan vara med, vilka delar av lokalen som fungerar och vad någon klarar framför kameran. Replikerna är skrivna för att sägas av folk som jobbar, inte skådespelar.",
        },
        {
          title: "Varför det bär",
          body: "Varje koncept förklarar vad som får klippet att fungera. Vet ni var poängen sitter kan ni byta ord utan att tappa den.",
        },
      ],
      replaces: {
        title: "Det här slipper ni",
        items: [
          "Scrollandet efter idéer i personalrummet",
          "Trender som redan är förbrukade när de når er",
          "Manus som ingen vill säga högt",
          "Gissningen om vem som ska stå var",
        ],
      },
      faq: [
        {
          q: "Var kommer idéerna till koncepten ifrån?",
          a: "Från klipp som redan fungerat, ofta i andra länder. Vi tar idén: premissen, strukturen, rytmen. Sedan skrivs den om för er och spelas in på nytt.",
        },
        {
          q: "Måste vi säga replikerna ordagrant?",
          a: "Nej. Säg dem som ni pratar. Det viktiga är att poängen kommer på rätt ställe.",
        },
        {
          q: "Hur lång tid tar det att filma ett koncept?",
          a: "Tid och antal personer står i konceptet. Allt är skrivet för att gå att filma under en vanlig arbetsdag.",
        },
      ],
    },
    {
      slug: "inspelning",
      seo: {
        title: "Klippmallar i LeTrend-appen | LeTrend",
        description:
          "Klippmallen tar en scen i taget och visar hur bilden ska se ut. Ni spelar in med mobilen, mallen håller längden och sätter ihop klippet.",
      },
      nav: { label: "Inspelning", blurb: "Ni filmar, mallen klipper" },
      hero: {
        eyebrow: "Inspelning",
        title: "Inspelning med klippmall, en scen i taget",
        lede: "Öppna konceptet i LeTrend-appen och tryck er vidare till klippmallen. En scen i taget, en förlaga som visar hur bilden ska se ut, och en timer som håller längden.",
        primary: { label: "Boka ett samtal", to: "/kom-igang" },
        secondary: { label: "Läs om koncepten", to: "/plattformen/koncept" },
      },
      mock: "inspelning",
      sections: [
        {
          title: "Förlagan visar hur det ska se ut",
          body: "Innan ni spelar in varje scen ser ni en liten förlaga: hur bilden ska se ut, var folk ska stå och vad som ska synas. Ni vet vad ni filmar innan ni trycker på inspelning.",
        },
        {
          title: "Mallen håller tiden åt er",
          body: "Klippmallen vet hur lång varje scen ska vara. Ni spelar in scen för scen, och mallen sätter ihop allt till ett färdigt klipp.",
          bullets: [
            "Scenlängderna är satta från konceptet",
            "En förlaga visar vad varje scen ska innehålla",
            "Ingen behöver kunna redigera",
          ],
        },
        {
          title: "Klippt som en byrå hade gjort det",
          body: "Det som skiljer ett hemmagjort klipp från ett byråklipp brukar vara klippningen. Den sköter mallen. Ni står för personerna och lokalen.",
        },
      ],
      replaces: {
        title: "Det här slipper ni",
        items: [
          "Kvällen framför redigeringsprogrammet",
          "Klippet som blev för långt eller för kort",
          "Jakten på den i personalen som ”kan klippa”",
          "Tagningarna som aldrig lämnade kamerarullen",
        ],
      },
      faq: [
        {
          q: "Behöver vi utrustning för att filma TikTok?",
          a: "En mobil räcker. Något att luta den mot hjälper när ni är två i bild.",
        },
        {
          q: "Vad gör vi om en tagning blir dålig?",
          a: "Ta om den. Varje scen spelas in för sig, så bara den scenen behöver göras om.",
        },
        {
          q: "Vem publicerar klippet?",
          a: "Ni, på ert eget TikTok-konto. Klippet är ert.",
        },
      ],
    },
    {
      slug: "uppfoljning",
      seo: {
        title: "Uppföljning av TikTok-klipp | LeTrend",
        description:
          "Hur det gick visar era publicerade klipp nyast först, vilka som kom från planen och hur veckorna gick. Verkliga siffror, inga påhittade mått.",
      },
      nav: { label: "Hur det gick", blurb: "Era klipp, inga påhittade mått" },
      hero: {
        eyebrow: "Hur det gick",
        title: "Uppföljning av era publicerade klipp",
        lede: "Era klipp nyast först, med visningar och gillningar. Vilka som kom från planen, vilka som var egna och hur veckorna gick.",
        primary: { label: "Boka ett samtal", to: "/kom-igang" },
        secondary: { label: "Se planen", to: "/plattformen/planen" },
      },
      mock: "resultat",
      sections: [
        {
          title: "Nyast först",
          body: "Varje publicerat klipp syns med datum och siffror. Ni ser dem bredvid varandra utan att leta klipp för klipp i TikTok.",
        },
        {
          title: "Planens och era egna",
          body: "Klipp från planen märks som planens. Det ni gjort på egen hand syns också, märkt som egna. Båda räknas till kontot.",
        },
        {
          title: "Veckorna som ”2 av 2”",
          body: "Takten följs vecka för vecka. ”2 av 2” betyder att båda dagarna blev av. Det är ett mått på vad ni faktiskt gjort.",
        },
      ],
      replaces: {
        title: "Det här slipper ni",
        items: [
          "Skärmdumpar av statistik i en mapp",
          "Månadsrapporten med diagram som ingen bad om",
          "Känslan att det nog gick okej",
          "Mått som låter bra och säger lite",
        ],
      },
      faq: [
        {
          q: "Lovar ni fler följare på TikTok?",
          a: "Nej. Vi kan inte styra vad algoritmen gör. Det vi står för är att ni vet vad ni filmar och att varje klipp är genomtänkt.",
        },
        {
          q: "Varför visar ni inte fler mått?",
          a: "Vi visar det som går att lita på. Ett påhittat index hjälper ingen att filma bättre nästa vecka.",
        },
        {
          q: "Vad händer med klipp som inte går bra?",
          a: "Er content manager ser samma lista. Ett klipp som inte bar blir underlag när nästa plats ska fyllas.",
        },
      ],
    },
    {
      slug: "content-manager",
      seo: {
        title: "Er content manager för TikTok | LeTrend",
        description:
          "Varje kund har en content manager som hittar klipp som fungerar, gör dem till koncept för just er och godkänner allt innan det når er plan.",
      },
      nav: { label: "Content manager", blurb: "Människan bakom er plan" },
      hero: {
        eyebrow: "Content manager",
        title: "Er content manager, människan bakom planen",
        lede: "Varje kund har en content manager. Hen letar i biblioteket, gör klipp till koncept för er och lägger dem i planen. Det är också hen ni pratar med.",
        primary: { label: "Boka ett samtal", to: "/kom-igang" },
        secondary: { label: "Läs om Världsmotorn", to: "/varldsmotorn" },
      },
      mock: "bibliotek",
      sections: [
        {
          title: "Frågan i klartext",
          body: "Biblioteket rymmer tusentals klipp som redan fungerat, många från andra länder. Er content manager skriver vad hen letar efter, som ”två vid en disk, torr humor, ingen mat i bild”. Frågan ställs mot hela biblioteket.",
        },
        {
          title: "Tre fack för passform",
          body: "Er content manager beskriver en gång vad ni har att filma med. Sedan hamnar varje klipp i ett fack.",
          bullets: [
            "Som det är: går att filma hos er direkt",
            "Anpassa: idén håller, detaljerna byts",
            "Bygg om: premissen är bra, resten skrivs om",
          ],
        },
        {
          title: "En människa godkänner",
          body: "Motorn föreslår. Er content manager läser, väljer och skriver om. Inget koncept hamnar i er plan utan att en människa har sagt ja.",
        },
      ],
      replaces: {
        title: "Det här slipper ni",
        items: [
          "Att själva hålla koll på vad som trendar",
          "Idéer som passar någon annans verksamhet",
          "Byrån som hör av sig en gång i månaden",
          "Mejltråden om vem som ansvarar för vad",
        ],
      },
      faq: [
        {
          q: "Vad gör en content manager hos LeTrend?",
          a: "Hen ansvarar för er. Hittar klipp som redan fungerat, skriver om dem till koncept för er och lägger dem i planen.",
        },
        {
          q: "Kommer någon ut och filmar hos oss?",
          a: "Nej. Ni filmar själva med er personal. Er content manager håller i planen och är den ni kontaktar.",
        },
        {
          q: "Är det en AI som väljer våra klipp?",
          a: "En modell föreslår. Er content manager väljer, skriver om och godkänner. Inget når er utan att en människa har sagt ja.",
        },
      ],
    },
  ],
};
