import type { PlatformContent } from "./types";

export const platform: PlatformContent = {
  seo: {
    title: "Plattformen för TikTok-klipp som fungerar | LeTrend",
    description:
      "LeTrends plattform samlar planen, koncepten, inspelningen och uppföljningen i mobilen, med en content manager och Världsmotorn bakom.",
  },
  hero: {
    eyebrow: "Plattformen",
    title: "Plattformen bakom era TikTok-klipp",
    lede:
      "I mobilen ser ni vad som ska filmas och hur det gick. Bakom det arbetar er content manager i sin studio, med Världsmotorn under huven.",
    primary: { label: "Boka ett samtal", to: "/kom-igang" },
    secondary: { label: "Så funkar det", to: "/sa-funkar-det" },
  },
  surfaces: {
    eyebrow: "Tre ytor",
    title: "En sida för er, en studio för oss",
    body: "Det ni ser är litet med flit. Arbetet som fyller det sker på andra ställen.",
    items: [
      {
        tag: "För er",
        title: "Er sida i mobilen",
        body: "Planen, nästa koncept och era publicerade klipp. Ni öppnar den, ser vad som ska filmas och trycker er vidare till klippmallen.",
      },
      {
        tag: "För er content manager",
        title: "Content managerns studio",
        body: "Här letar er content manager i biblioteket, gör klipp till koncept för er och lägger dem i planen.",
      },
      {
        tag: "Under huven",
        title: "Världsmotorn",
        body: "Samlar klipp som redan fungerar, ofta i andra länder, och läser ut vad som händer i dem. En modell föreslår. En människa godkänner.",
      },
    ],
  },
  modulesHeading: {
    eyebrow: "Delarna",
    title: "Fem delar, en sida i mobilen",
    body: "Varje del har en egen sida. Börja där det skaver mest hos er.",
  },
  principles: {
    eyebrow: "Så är det byggt",
    title: "Fyra saker vi inte kompromissar med",
    items: [
      {
        title: "Ni fyller inte i fält",
        body: "Det ni ser i mobilen finns där redan när ni öppnar den. Förarbetet gör er content manager och motorn.",
      },
      {
        title: "Alternativ ett är det som ska göras",
        body: "Varje plats har ett till tre alternativ. Det första är vårt förslag. De andra finns för dagar när något annat passar bättre.",
      },
      {
        title: "En människa godkänner",
        body: "Motorn föreslår. Inget koncept når er innan er content manager har läst det och sagt ja.",
      },
      {
        title: "Siffrorna är era",
        body: "Hur det gick visar era publicerade klipp och vad de faktiskt fick. Vi räknar inte fram mått som inte finns.",
      },
    ],
  },
  faq: {
    title: "Frågor om plattformen",
    items: [
      {
        q: "Måste vi kunna redigera?",
        a: "Nej. Klippmallen i LeTrend-appen håller scenlängderna. Ni spelar in scen för scen och mallen sätter ihop klippet.",
      },
      {
        q: "Vem bestämmer vad vi filmar?",
        a: "Er content manager föreslår, ni väljer. Passar inget av alternativen avböjer ni platsen och skriver varför, så tar er content manager med sig det till nästa förslag.",
      },
      {
        q: "Är det AI som gör klippen?",
        a: "Nej. Varje klipp spelas in av er, i er lokal. AI används för att förstå klippen i biblioteket. Vi gör inga AI-genererade klipp och använder ingen AI-röst.",
      },
      {
        q: "Hur kommer vi igång med appen?",
        a: "Vid starten går er content manager igenom hur ni öppnar koncepten och klippmallarna. Sedan finns allt i mobilen.",
      },
    ],
  },
  features: [
    {
      slug: "planen",
      seo: {
        title: "Planen: en innehållsplan för TikTok | LeTrend",
        description:
          "Planen visar vad ni ska filma nu, vad som kommer och vad som är gjort. Varje plats har en dag och ett till tre alternativ att välja mellan.",
      },
      nav: { label: "Planen", blurb: "Vad som ska filmas, och när" },
      hero: {
        eyebrow: "Planen",
        title: "En innehållsplan som säger vad ni filmar nu",
        lede: "Planen är en rad av platser. En är nu, de kommande ligger framför och de gjorda bakom. Nästa sak att filma står alltid överst.",
        primary: { label: "Boka ett samtal", to: "/kom-igang" },
        secondary: { label: "Se hur ett koncept ser ut", to: "/plattformen/koncept" },
      },
      mock: "plan",
      sections: [
        {
          title: "Platser, dagar och takt",
          body: "Takten är de veckodagar ni publicerar. Varje plats i planen får en av de dagarna och ett koncept att filma.",
          bullets: [
            "Nu: det som ska filmas härnäst",
            "Kommande: det som ligger på kö",
            "Gjort: det ni redan har publicerat",
          ],
        },
        {
          title: "Ett till tre alternativ",
          body: "Alternativ ett är det vi tror mest på. Är ni färre i tjänst än vanligt finns det ofta ett annat som kräver mindre.",
        },
        {
          title: "Välj eller avböj",
          body: "Ni väljer ett alternativ, eller avböjer och skriver varför. ”Kocken är ledig” räcker. Er content manager tar det med sig när nästa plats fylls.",
        },
      ],
      replaces: {
        title: "Det här slipper ni",
        items: [
          "Gruppchatten där idéerna drunknar",
          "Kalkylarket som ingen rört sedan vecka två",
          "Frågan om vad ni ska lägga upp, ställd vid stängning",
          "Lappen på kylskåpet med idéer ingen hann med",
        ],
      },
      faq: [
        {
          q: "Hur ofta ska vi publicera på TikTok?",
          a: "Det bestämmer vi tillsammans vid starten. Takten ska gå att hålla en vanlig vecka, också när någon är sjuk.",
        },
        {
          q: "Vad händer om vi missar en dag?",
          a: "Säg till er content manager, så läggs planen om. Ofta finns det ett alternativ som går fortare att filma.",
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
          "Ett koncept från LeTrend beskriver klippet scen för scen: roll, längd, vad som syns, repliker och text i bild. Skrivet för er lokal och personal.",
      },
      nav: { label: "Koncept", blurb: "Klippet beskrivet scen för scen" },
      hero: {
        eyebrow: "Koncept",
        title: "TikTok-koncept skrivna scen för scen",
        lede: "Ett koncept är det ni läser innan ni filmar. Vad som händer, varför det fungerar och scenerna i ordning, skrivet för er lokal och era personer.",
        primary: { label: "Boka ett samtal", to: "/kom-igang" },
        secondary: { label: "Se exempel", to: "/exempel" },
      },
      mock: "koncept",
      sections: [
        {
          title: "Varje scen har en roll",
          body: "Rollen säger vad scenen ska göra för klippet. Varje scen har också en längd, vad som syns, repliker och text i bild.",
          bullets: [
            "Krok: det som får någon att stanna",
            "Upplägg: vad som pågår",
            "Vändning: det som ändrar läget",
            "Poäng: där det landar",
            "Avslut: hur klippet släpper",
          ],
        },
        {
          title: "Skrivet för er",
          body: "Konceptet utgår från vad ni har att filma med. Hur många som kan vara med, vilka delar av lokalen som syns och vad någon klarar framför kameran. Replikerna är skrivna för att sägas av någon som inte är skådespelare.",
        },
        {
          title: "Varför det fungerar",
          body: "Varje koncept säger vad som bär klippet. Vet ni var skämtet sitter kan ni byta ett ord utan att tappa det.",
        },
      ],
      replaces: {
        title: "Det här slipper ni",
        items: [
          "Att scrolla efter idéer i personalrummet",
          "Trendlistor som är förbrukade när de når er",
          "Manus som ingen vill säga högt",
          "Gissningen om vem som ska stå var",
        ],
      },
      faq: [
        {
          q: "Var kommer idéerna till koncepten ifrån?",
          a: "Från klipp som redan har fungerat, ofta i andra länder. Vi tar idén: premissen, strukturen, rytmen. Sedan skrivs den om för er och spelas in på nytt av er.",
        },
        {
          q: "Måste vi säga replikerna exakt?",
          a: "Nej. Säg dem som ni pratar. Det viktiga är att poängen kommer på rätt ställe.",
        },
        {
          q: "Hur lång tid tar det att filma ett koncept?",
          a: "Det står i konceptet, tillsammans med hur många som behövs. Koncepten skrivs för att gå att filma en vanlig arbetsdag.",
        },
      ],
    },
    {
      slug: "inspelning",
      seo: {
        title: "Inspelning med klippmallar i LeTrend-appen | LeTrend",
        description:
          "Öppna konceptet i mobilen, se referensen och era repliker och spela in i en klippmall som håller scenlängderna. Ni filmar, mallen klipper.",
      },
      nav: { label: "Inspelning", blurb: "Ni filmar, mallen klipper" },
      hero: {
        eyebrow: "Inspelning",
        title: "Inspelning med klippmallar: ni filmar, mallen klipper",
        lede: "Konceptet öppnas i LeTrend-appen. Ett tryck tar er till en klippmall som håller scenlängderna och visar vad som ska spelas in i varje scen.",
        primary: { label: "Boka ett samtal", to: "/kom-igang" },
        secondary: { label: "Läs om koncepten", to: "/plattformen/koncept" },
      },
      mock: "nu",
      sections: [
        {
          title: "Se referensen först",
          body: "I mobilen ser ni referensen idén kommer ifrån, era repliker och scenerna i ordning. Ni vet hur det ska se ut innan ni börjar spela in.",
        },
        {
          title: "Mallen håller tiden",
          body: "Klippmallen vet hur lång varje scen ska vara. Ni spelar in scen för scen och ser hela tiden vad som ska vara med i bild.",
          bullets: [
            "Scenlängderna är redan satta",
            "Varje scen visar vad som ska spelas in",
            "Ingen behöver kunna redigera",
          ],
        },
        {
          title: "Klippt som hos en byrå",
          body: "Det som brukar skilja ett hemmagjort klipp från ett byråklipp är klippningen. Den sköter mallen. Ni står för personerna och lokalen, och det är dem publiken ska se.",
        },
      ],
      replaces: {
        title: "Det här slipper ni",
        items: [
          "Kvällen med redigeringsprogrammet",
          "Klippet som blev några sekunder för långt",
          "Att leta efter den i personalen som ”kan sånt där”",
          "Tagningarna som aldrig lämnar kamerarullen",
        ],
      },
      faq: [
        {
          q: "Behöver vi någon utrustning för att filma TikTok?",
          a: "En mobil räcker. Något att ställa den mot hjälper när ni är två i bild.",
        },
        {
          q: "Vad gör vi om en tagning blir fel?",
          a: "Ta om den. Varje scen spelas in för sig, så det är bara den scenen som behöver göras igen.",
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
        title: "Uppföljning av era TikTok-klipp | LeTrend",
        description:
          "Hur det gick visar era publicerade TikTok-klipp nyast först, vilka som kom från planen och hur många veckor ni höll takten. Inga påhittade mått.",
      },
      nav: { label: "Hur det gick", blurb: "Era klipp, utan påhittade mått" },
      hero: {
        eyebrow: "Hur det gick",
        title: "Uppföljning av det ni faktiskt har publicerat",
        lede: "Era publicerade klipp, nyast först, med visningar och gillningar. Vilka som kom från planen, vilka som var era egna och hur veckorna gick.",
        primary: { label: "Boka ett samtal", to: "/kom-igang" },
        secondary: { label: "Se planen", to: "/plattformen/planen" },
      },
      mock: "resultat",
      sections: [
        {
          title: "Nyast först",
          body: "Varje klipp ni publicerat ligger i en lista med datum och antal. Ni ser dem bredvid varandra utan att leta i TikTok klipp för klipp.",
        },
        {
          title: "Planens klipp och era egna",
          body: "Klipp som kom från planen är märkta. Det ni gjort på eget initiativ syns också, som egna. Båda hör till kontot.",
        },
        {
          title: "Veckorna som ”2 av 2”",
          body: "Takten följs vecka för vecka. ”2 av 2” betyder att båda dagarna blev av. Det är ett mått på vad ni gjort, och det går att påverka.",
        },
      ],
      replaces: {
        title: "Det här slipper ni",
        items: [
          "Skärmdumpar av statistik i en mapp",
          "Månadsrapporten med diagram ingen bad om",
          "Känslan av att det nog gick bra",
          "Mått som låter bra och betyder lite",
        ],
      },
      faq: [
        {
          q: "Lovar ni fler följare på TikTok?",
          a: "Nej. Vi kan inte lova vad algoritmen gör. Det vi står för är att ni vet vad ni ska filma och att det är genomtänkt.",
        },
        {
          q: "Varför visar ni inte fler mått?",
          a: "Vi visar det som går att lita på. Ett påhittat index hjälper ingen att filma bättre nästa vecka.",
        },
        {
          q: "Vad händer med klipp som går dåligt?",
          a: "Er content manager ser samma lista som ni. Ett klipp som inte bar är också underlag när nästa plats ska fyllas.",
        },
      ],
    },
    {
      slug: "content-manager",
      seo: {
        title: "Er content manager för TikTok | LeTrend",
        description:
          "Varje kund har en content manager som letar i biblioteket av klipp som fungerar, gör dem till koncept för er och godkänner allt innan det når er.",
      },
      nav: { label: "Content manager", blurb: "Människan och studion bakom planen" },
      hero: {
        eyebrow: "Content manager",
        title: "En content manager som känner er verksamhet",
        lede: "Varje kund har en content manager. Hen letar i biblioteket, gör klipp till koncept för just er och lägger dem i planen.",
        primary: { label: "Boka ett samtal", to: "/kom-igang" },
        secondary: { label: "Läs om Världsmotorn", to: "/varldsmotorn" },
      },
      mock: "bibliotek",
      sections: [
        {
          title: "Biblioteket och frågan i klartext",
          body: "Biblioteket rymmer tusentals klipp som redan fungerat, många från andra länder. Er content manager skriver vad hen letar efter, som ”två personer vid en disk, torr humor, ingen mat i bild”. Frågan ställs till varje klipp i biblioteket.",
        },
        {
          title: "Passform i tre fack",
          body: "Er content manager beskriver en gång vad ni har att filma med. Sedan hamnar varje klipp i ett av tre fack.",
          bullets: [
            "Som det är: går att filma hos er utan ändringar",
            "Anpassa: idén håller, detaljerna byts",
            "Bygg om: premissen är bra, resten skrivs om",
          ],
        },
        {
          title: "En människa säger ja",
          body: "Motorn föreslår. Er content manager läser, väljer och skriver om. Inget koncept hamnar i er plan utan att en människa har godkänt det.",
        },
      ],
      replaces: {
        title: "Det här slipper ni",
        items: [
          "Att själv hålla koll på vad som trendar",
          "Idéer som passar någon annans lokal",
          "Byrån som hör av sig en gång i månaden",
          "Mejltrådar om vem som gör vad",
        ],
      },
      faq: [
        {
          q: "Vad gör en content manager hos LeTrend?",
          a: "Hen ansvarar för er. Hittar klipp som redan fungerar, gör dem till koncept för er och lägger dem i planen. Det är också hen ni pratar med.",
        },
        {
          q: "Kommer någon ut och filmar hos oss?",
          a: "Nej. Ingen filmare kommer ut, ni filmar själva med er personal. Er content manager håller i planen och är den ni hör av er till.",
        },
        {
          q: "Är det en AI som väljer våra klipp?",
          a: "En modell föreslår. Er content manager väljer, skriver om och godkänner. Inget når er utan att en människa har sagt ja.",
        },
      ],
    },
  ],
};
