import type { IndustryPage } from "./types";

export const industryPages: IndustryPage[] = [
  {
    slug: "restauranger",
    seo: {
      title: "TikTok för restauranger | LeTrend",
      description:
        "TikTok-koncept för restauranger: er personal filmar i er lokal med mobilen, scen för scen. En plan som går att hålla mellan serveringarna.",
    },
    nav: { label: "Restauranger", blurb: "Filmade mellan serveringarna" },
    hero: {
      eyebrow: "För restauranger",
      title: "TikTok för restauranger: kök, matsal, personal",
      lede: "Det räcker långt. Vi väljer vad som ska filmas och skriver koncepten scen för scen. Ni filmar mellan serveringarna, med mobilen.",
      primary: { label: "Boka ett samtal", to: "/kom-igang" },
      secondary: { label: "Se exempel", to: "/exempel" },
    },
    pains: {
      eyebrow: "Det som skaver",
      title: "Varför det aldrig blir av",
      items: [
        {
          title: "Fönstret mellan passen är kort",
          body: "Lunchen är slut, middagen har inte börjat. Den stunden vill ingen ägna åt att hitta på en idé från noll.",
        },
        {
          title: "Tallrikar försvinner i flödet",
          body: "De flesta restauranger lägger upp sin mat. Det ser snyggt ut. Det går inte att säga vems det var.",
        },
        {
          title: "Den som kunde TikTok slutade",
          body: "Ofta är det en i personalen som sköter kontot. Byter den jobb står kontot still tills nästa dyker upp.",
        },
      ],
    },
    formats: {
      eyebrow: "Format",
      title: "Fyra format som brukar bära i en restaurang",
      items: [
        {
          title: "Sketch i köket",
          body: "Kort skämt mellan kocken och servisen. Kök finns i varje restaurang, så idéer från andra länder går att flytta hit rakt av.",
          lane: "anpassa",
        },
        {
          title: "Beställningen som spårar ur",
          body: "En gäst, en servitör och ett missförstånd. Det kräver ett bord och två personer.",
          lane: "som-det-ar",
        },
        {
          title: "Kocken svarar",
          body: "Kocken tar en fråga eller en kommentar. Formen är enkel. Tonen måste skrivas om för just er kock.",
          lane: "bygg-om",
        },
        {
          title: "Efter sista gästen",
          body: "Personalen som de är när ingen gäst ser på. Enkelt att filma. Säger mycket om stället.",
          lane: "anpassa",
        },
      ],
    },
    week: {
      eyebrow: "En vecka",
      title: "Så kan en vecka se ut",
      steps: [
        "Måndag: er content manager lägger koncept i planen",
        "Tisdag förmiddag: ni väljer alternativ",
        "Tisdag efter lunch: två personer filmar i klippmallen",
        "Samma kväll: klippet publiceras",
        "Torsdag: nästa plats i planen, nytt koncept",
      ],
    },
    faq: [
      {
        q: "Måste kocken vara med i bild?",
        a: "Nej. Passformen utgår från vem som vill och kan vara med. Koncepten skrivs efter det.",
      },
      {
        q: "Ska vi visa maten i våra TikTok-klipp?",
        a: "Gärna, men i bakgrunden. Klippen bygger på personer och humor. Maten finns där den hör hemma: på tallriken bakom dem.",
      },
      {
        q: "Fungerar det för en mindre restaurang?",
        a: "Ja. Koncepten skrivs efter hur många ni är och vilken lokal ni har. Två personer och ett bord är en bra start.",
      },
    ],
  },
  {
    slug: "kafeer",
    seo: {
      title: "TikTok för kaféer | LeTrend",
      description:
        "TikTok-koncept för kaféer: baristan, disken och stammisarna. Filmat med mobilen av er personal, klippt med en färdig klippmall i appen.",
    },
    nav: { label: "Kaféer", blurb: "Disken, kön och stammisarna" },
    hero: {
      eyebrow: "För kaféer",
      title: "TikTok för kaféer: disk, kö och stammisar",
      lede: "Det mesta finns redan. Vi skriver koncepten, ni filmar mellan rusningarna med mobilen.",
      primary: { label: "Boka ett samtal", to: "/kom-igang" },
      secondary: { label: "Se exempel", to: "/exempel" },
    },
    pains: {
      eyebrow: "Det som skaver",
      title: "Varför det aldrig blir av",
      items: [
        {
          title: "Rusningarna äter dagen",
          body: "Morgonen och lunchen är fulla. Klippen måste gå att filma i lugnet mellan, med dem som råkar jobba.",
        },
        {
          title: "Varje latte ser likadan ut",
          body: "Mönster i mjölkskummet finns i varje flöde. Det som skiljer er från kaféet tvärs över gatan är personerna bakom disken.",
        },
        {
          title: "En eller två i tjänst",
          body: "Ofta jobbar en eller två samtidigt. Koncepten måste fungera med det.",
        },
      ],
    },
    formats: {
      eyebrow: "Format",
      title: "Fyra format som brukar bära på ett kafé",
      items: [
        {
          title: "Stammisen",
          body: "Baristan vet vad stammisen ska ha innan hen hunnit säga något. Idén finns på kaféer i många länder. Den behöver bara era repliker.",
          lane: "anpassa",
        },
        {
          title: "Öppningsrutinen sedd inifrån",
          body: "Nycklar, lampor, första kaffet till personalen. Lugnt, kort, går att filma ensam.",
          lane: "som-det-ar",
        },
        {
          title: "Beställningen som inte finns",
          body: "En gäst beställer något helt orimligt och baristan tar det på största allvar.",
          lane: "anpassa",
        },
        {
          title: "Baristan gissar",
          body: "Baristan läser av gästen utifrån beställningen. Tonen måste sitta, så konceptet skrivs om för den som står bakom just er disk.",
          lane: "bygg-om",
        },
      ],
    },
    week: {
      eyebrow: "En vecka",
      title: "Så kan en vecka se ut",
      steps: [
        "Måndag: nya koncept i planen",
        "Tisdag efter morgonrusningen: ni väljer och filmar",
        "Klippet publiceras samma dag",
        "Torsdag: nästa plats, gärna ett koncept som funkar med en person",
        "Fredag: ni ser hur veckans klipp gick",
      ],
    },
    faq: [
      {
        q: "Vi är bara två som jobbar. Räcker det för TikTok?",
        a: "Ja. Passformen utgår från hur många som kan vara med. Det finns koncept som funkar med en eller två.",
      },
      {
        q: "Kan vi filma när det är gäster i lokalen?",
        a: "Det går, men lugna stunder är enklare. Fråga alltid gäster innan de hamnar i bild.",
      },
      {
        q: "Måste vi dansa?",
        a: "Nej. Klippen bygger på personer och humor. Ingen får ett koncept som kräver något de inte klarar framför kameran.",
      },
    ],
  },
  {
    slug: "barer",
    seo: {
      title: "TikTok för barer | LeTrend",
      description:
        "TikTok-koncept för barer: personerna i centrum, glaset i bakgrunden. Filmat av er personal, planerat så att det går att göra före öppning.",
    },
    nav: { label: "Barer", blurb: "Personerna i centrum, glaset i bakgrunden" },
    hero: {
      eyebrow: "För barer",
      title: "TikTok för barer: personal i förgrunden",
      lede: "En bar har stämning, en disk och personal som kan prata. Det räcker. Vi skriver koncepten, ni filmar före öppning eller en lugn vardag.",
      primary: { label: "Boka ett samtal", to: "/kom-igang" },
      secondary: { label: "Se exempel", to: "/exempel" },
    },
    pains: {
      eyebrow: "Det som skaver",
      title: "Varför det aldrig blir av",
      items: [
        {
          title: "Ni jobbar när andra scrollar",
          body: "Kvällen är full. Klippen behöver gå att göra före öppning eller en lugn vardag.",
        },
        {
          title: "Mörkt och högljutt",
          body: "Stämningen på plats blir grumlig i en mobil. Koncepten väljs efter ljuset ni har.",
        },
        {
          title: "Glaset tar över",
          body: "Det är lätt att låta drinken bli huvudsaken. Klipp där personerna bär är enklare att stå för och enklare att känna igen.",
        },
      ],
    },
    formats: {
      eyebrow: "Format",
      title: "Fyra format som brukar bära i en bar",
      items: [
        {
          title: "Bartendern läser av gästen",
          body: "En gäst kommer fram och bartendern vet redan. Skämtet sitter i blicken.",
          lane: "anpassa",
        },
        {
          title: "Före öppning",
          body: "Stolarna ner, lamporna på, musiken som testas. Personalen innan första gästen.",
          lane: "som-det-ar",
        },
        {
          title: "Stammisen vid baren",
          body: "Den som alltid sitter på samma stol. Spelas av någon i personalen, eller av en stammis som vill vara med.",
          lane: "anpassa",
        },
        {
          title: "Bakom baren",
          body: "Vad bartendrarna säger till varandra när gästen vänt ryggen till. Repliken skrivs för er personal och er publik.",
          lane: "bygg-om",
        },
      ],
    },
    week: {
      eyebrow: "En vecka",
      title: "Så kan en vecka se ut",
      steps: [
        "Måndag: koncept i planen",
        "Onsdag: ni väljer alternativ",
        "Torsdag före öppning: två personer filmar",
        "Torsdag kväll: klippet publiceras",
        "Lördag före öppning: nästa plats i planen",
      ],
    },
    faq: [
      {
        q: "Får vi visa alkohol i TikTok-klippen?",
        a: "Vi skriver koncepten så att personerna står i centrum och drycken är bakgrund. Är ni osäkra på vad som gäller, fråga den som har hand om ert serveringstillstånd innan ni publicerar.",
      },
      {
        q: "Det är mörkt hos oss. Går det att filma?",
        a: "Ja. Filma gärna före öppning med allt ljus på. Er content manager väljer koncept som fungerar i den lokal ni har.",
      },
      {
        q: "Kan gäster vara med i klippen?",
        a: "Om de vill och har sagt ja innan. En stamgäst som tycker det är roligt kan bli ett återkommande inslag.",
      },
    ],
  },
  {
    slug: "kedjor",
    seo: {
      title: "TikTok för kedjor och flera enheter | LeTrend",
      description:
        "TikTok-koncept för kedjor: samma idéer filmas i olika lokaler med lokal personal. En content manager håller ihop planen för alla enheter.",
    },
    nav: { label: "Kedjor", blurb: "Flera lokaler, en plan" },
    hero: {
      eyebrow: "För kedjor",
      title: "TikTok för restaurangkedjor med en plan",
      lede: "Varje enhet filmar med sina egna personer i sin egen lokal. Vi håller ihop idéerna och planen så att kontot hänger samman.",
      primary: { label: "Boka ett samtal", to: "/kom-igang" },
      secondary: { label: "Se priser", to: "/priser" },
    },
    pains: {
      eyebrow: "Det som skaver",
      title: "Varför det aldrig blir av",
      items: [
        {
          title: "Ett konto, många lokaler",
          body: "Vem ska filma, och var? Utan plan blir det den enhet där någon råkar vara intresserad.",
        },
        {
          title: "Centralt material ser centralt ut",
          body: "Klipp från huvudkontoret ser ut som reklam. Gästerna känner igen personalen på sitt eget ställe.",
        },
        {
          title: "Olika förutsättningar",
          body: "En enhet har en lång bar, en annan en liten disk. Samma koncept måste gå att filma i båda.",
        },
      ],
    },
    formats: {
      eyebrow: "Format",
      title: "Fyra format som brukar bära för en kedja",
      items: [
        {
          title: "Samma koncept, flera lokaler",
          body: "En idé filmas i flera enheter med deras egna personer. Kontot hänger ihop och varje ställe får synas.",
          lane: "anpassa",
        },
        {
          title: "Enheterna mot varandra",
          body: "Två lokaler tävlar i något litet och fånigt. Båda behöver filma samma vecka, så planen läggs efter det.",
          lane: "bygg-om",
        },
        {
          title: "Personalen visar sitt ställe",
          body: "En person per enhet, en kort replik, samma form varje gång. Det blir en serie.",
          lane: "anpassa",
        },
        {
          title: "Nyöppningen",
          body: "En ny enhet öppnar och personalen gör allt för första gången. Går att filma som det är.",
          lane: "som-det-ar",
        },
      ],
    },
    week: {
      eyebrow: "En vecka",
      title: "Så kan en vecka se ut",
      steps: [
        "Måndag: planen visar vilken enhet som har veckans platser",
        "Enheten väljer alternativ efter vem som jobbar",
        "Personalen filmar på plats med klippmallen",
        "Klippet publiceras enligt takten",
        "Er content manager följer upp och lägger nästa vecka",
      ],
    },
    faq: [
      {
        q: "Ska varje enhet ha ett eget TikTok-konto?",
        a: "Det beror på om gästerna ser er som ett ställe eller flera. Vi går igenom det på första samtalet.",
      },
      {
        q: "Hur håller vi varumärket enhetligt?",
        a: "Koncepten skrivs med samma ton för alla enheter. Personerna får vara olika. Det är en del av poängen.",
      },
      {
        q: "Hur fungerar priset för flera enheter?",
        a: "Ni får en offert utifrån hur många enheter som ska vara med och hur ofta ni vill publicera. Ingen bindningstid.",
      },
    ],
  },
];
