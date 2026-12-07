import type { IndustryPage } from "./types";

export const industryPages: IndustryPage[] = [
  {
    slug: "restauranger",
    seo: {
      title: "TikTok för restauranger | LeTrend",
      description:
        "TikTok för restauranger: klipp som er personal filmar i er egen lokal, med koncept scen för scen och en plan som går att hålla mellan serveringarna.",
    },
    nav: { label: "Restauranger", blurb: "Klipp som filmas mellan serveringarna" },
    hero: {
      eyebrow: "För restauranger",
      title: "TikTok för restauranger som har fullt upp",
      lede: "Ni har ett kök, en matsal och personal med åsikter. Det räcker långt. Vi väljer vad som ska filmas, ni filmar mellan serveringarna.",
      primary: { label: "Boka ett samtal", to: "/kom-igang" },
      secondary: { label: "Se exempel", to: "/exempel" },
    },
    pains: {
      eyebrow: "Det som skaver",
      title: "Varför det sällan blir av",
      items: [
        {
          title: "Tiden finns mellan passen",
          body: "Lunchen är slut, middagen har inte börjat. Det fönstret är kort, och ingen vill lägga det på att hitta på en idé.",
        },
        {
          title: "Tallrikar drunknar i flödet",
          body: "De flesta restauranger lägger upp sin mat. Det ser bra ut, och det är svårt att minnas vems det var.",
        },
        {
          title: "Den som kunde TikTok slutade",
          body: "Ofta är det en person i personalen som håller i kontot. Byter den jobb står kontot still.",
        },
      ],
    },
    formats: {
      eyebrow: "Format",
      title: "Format som brukar fungera i en restaurang",
      items: [
        {
          title: "Sketch i köket",
          body: "Ett kort skämt mellan kocken och servisen. Kök finns överallt, så idéer från andra länder går ofta att flytta hit med små ändringar.",
          lane: "anpassa",
        },
        {
          title: "Beställningen som går fel",
          body: "En gäst, en servitör och ett missförstånd. Kräver ett bord och två personer.",
          lane: "som-det-ar",
        },
        {
          title: "Kocken svarar",
          body: "Kocken svarar på en fråga eller en kommentar. Formen är enkel, men tonen måste skrivas om för just er kock.",
          lane: "bygg-om",
        },
        {
          title: "När sista gästen gått",
          body: "Personalen som de är när ingen tittar. Lätt att filma, och det säger mycket om stället.",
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
        "Torsdag: nästa plats, nytt koncept",
      ],
    },
    faq: [
      {
        q: "Måste kocken vara med i bild?",
        a: "Nej. Passformen utgår från vem som vill och kan vara med, och koncepten skrivs efter det.",
      },
      {
        q: "Ska vi visa maten i våra TikTok-klipp?",
        a: "Gärna, men i bakgrunden. Klippen bygger på personer och humor. Maten finns där den hör hemma, på tallriken bakom dem.",
      },
      {
        q: "Fungerar det för en mindre restaurang?",
        a: "Ja. Koncepten skrivs efter hur många ni är och vilken lokal ni har. Två personer och ett bord räcker långt.",
      },
    ],
  },
  {
    slug: "kafeer",
    seo: {
      title: "TikTok för kaféer | LeTrend",
      description:
        "TikTok för kaféer: koncept för baristan, disken och stammisarna, filmade med mobilen av er egen personal och klippta med en färdig klippmall.",
    },
    nav: { label: "Kaféer", blurb: "Disken, kön och stammisarna" },
    hero: {
      eyebrow: "För kaféer",
      title: "TikTok för kaféer, filmat vid er egen disk",
      lede: "Ett kafé har det mesta som behövs: en disk, en kö och stammisar med åsikter om mjölken. Vi skriver koncepten, ni filmar mellan rusningarna.",
      primary: { label: "Boka ett samtal", to: "/kom-igang" },
      secondary: { label: "Se exempel", to: "/exempel" },
    },
    pains: {
      eyebrow: "Det som skaver",
      title: "Varför det sällan blir av",
      items: [
        {
          title: "Rusningarna styr dagen",
          body: "Morgonen och lunchen är fulla. Klippen måste gå att filma i lugnet mellan, med dem som råkar jobba.",
        },
        {
          title: "Varje latte ser likadan ut",
          body: "Mönster i mjölkskummet finns i varje flöde. Det som skiljer er från kaféet tvärs över gatan är personerna bakom disken.",
        },
        {
          title: "Få i tjänst",
          body: "Ofta är det en eller två som jobbar. Koncepten måste fungera med det.",
        },
      ],
    },
    formats: {
      eyebrow: "Format",
      title: "Format som brukar fungera på ett kafé",
      items: [
        {
          title: "Stammisen",
          body: "Baristan vet vad stammisen ska ha innan hen hunnit säga något. Idén finns på kaféer i många länder och behöver bara era repliker.",
          lane: "anpassa",
        },
        {
          title: "Öppningsrutinen sedd inifrån",
          body: "Nycklar, lampor, första kaffet till personalen. Lugnt, kort och går att filma ensam.",
          lane: "som-det-ar",
        },
        {
          title: "Beställningen som inte finns",
          body: "En gäst beställer något helt orimligt och baristan tar det på största allvar.",
          lane: "anpassa",
        },
        {
          title: "Baristan gissar",
          body: "Baristan läser av gästen utifrån beställningen. Tonen måste sitta, så idén skrivs om för den som står bakom just er disk.",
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
        "Torsdag: nästa plats, gärna ett koncept för en person",
        "Fredag: ni ser hur veckans klipp gick",
      ],
    },
    faq: [
      {
        q: "Vi är bara två som jobbar. Räcker det för TikTok?",
        a: "Ja. Passformen utgår från hur många som kan vara med, och det finns koncept som filmas med en eller två personer.",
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
        "TikTok för barer: klipp där bartendern och personalen står i centrum, filmade av er egen personal och planerade så att de går att göra före öppning.",
    },
    nav: { label: "Barer", blurb: "Personerna i centrum, glaset i bakgrunden" },
    hero: {
      eyebrow: "För barer",
      title: "TikTok för barer, med personerna i centrum",
      lede: "En bar har stämning, en disk och personal som kan prata. Klippen bygger på dem. Det som står i glaset får vara bakgrund.",
      primary: { label: "Boka ett samtal", to: "/kom-igang" },
      secondary: { label: "Se exempel", to: "/exempel" },
    },
    pains: {
      eyebrow: "Det som skaver",
      title: "Varför det sällan blir av",
      items: [
        {
          title: "Ni jobbar när andra scrollar",
          body: "Kvällen är full. Det som ska filmas behöver gå att göra före öppning eller en lugn vardag.",
        },
        {
          title: "Mörkt och högljutt",
          body: "Det som är stämning på plats blir grumligt i en mobil. Koncepten väljs efter ljuset ni har.",
        },
        {
          title: "Glaset tar över",
          body: "Det är lätt att låta drinken bli huvudsaken. Klipp där personerna bär är enklare att stå för, och enklare att känna igen.",
        },
      ],
    },
    formats: {
      eyebrow: "Format",
      title: "Format som brukar fungera i en bar",
      items: [
        {
          title: "Bartendern läser av gästen",
          body: "En gäst kommer fram och bartendern vet redan. Skämtet sitter i blicken.",
          lane: "anpassa",
        },
        {
          title: "Före öppning",
          body: "Stolarna ner, lamporna på, musiken som testas. Personalen som de är innan första gästen.",
          lane: "som-det-ar",
        },
        {
          title: "Stammisen vid baren",
          body: "Den som alltid sitter på samma stol. Spelas av någon i personalen, eller av en stammis som vill vara med.",
          lane: "anpassa",
        },
        {
          title: "Bakom baren",
          body: "Vad bartendrarna säger till varandra när gästen vänt ryggen till. Repliken behöver skrivas för er personal och er publik.",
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
        "Lördag före öppning: nästa plats",
      ],
    },
    faq: [
      {
        q: "Får vi visa alkohol i TikTok-klippen?",
        a: "Vi skriver koncepten så att personerna står i centrum och drycken är bakgrund. Är ni osäkra på vad som gäller för just er, fråga den som har hand om ert serveringstillstånd innan ni publicerar.",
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
        "TikTok för kedjor med flera enheter: koncept som går att filma i olika lokaler, en content manager som håller ihop planen och personal som filmar på plats.",
    },
    nav: { label: "Kedjor", blurb: "Flera lokaler, en plan" },
    hero: {
      eyebrow: "För kedjor",
      title: "TikTok för kedjor med flera enheter",
      lede: "Flera lokaler, flera personalgrupper och ett varumärke som ska kännas igen. Vi håller ihop idéerna och planen, varje enhet filmar med sina egna personer.",
      primary: { label: "Boka ett samtal", to: "/kom-igang" },
      secondary: { label: "Se priser", to: "/priser" },
    },
    pains: {
      eyebrow: "Det som skaver",
      title: "Varför det sällan blir av",
      items: [
        {
          title: "Ett konto, många lokaler",
          body: "Vem ska filma, och var? Utan en plan blir det den enhet där någon råkar vara intresserad.",
        },
        {
          title: "Centralt material känns centralt",
          body: "Klipp som görs på huvudkontoret ser ut som reklam. Gästerna känner igen personalen på sitt eget ställe.",
        },
        {
          title: "Olika förutsättningar",
          body: "En enhet har en lång bar, en annan en liten disk. Samma idé måste gå att filma i båda.",
        },
      ],
    },
    formats: {
      eyebrow: "Format",
      title: "Format som brukar fungera för en kedja",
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
          title: "Personalen presenterar sitt ställe",
          body: "En person per enhet, en kort replik, samma form varje gång. Det blir en serie.",
          lane: "anpassa",
        },
        {
          title: "Nyöppningen",
          body: "En ny enhet öppnar och personalen gör allt för första gången. Formen går att filma som den är.",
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
        "Er content manager ser vad som blev av och lägger nästa vecka",
      ],
    },
    faq: [
      {
        q: "Ska varje enhet ha ett eget TikTok-konto?",
        a: "Det beror på om gästerna ser er som ett ställe eller flera. Vi går igenom det på första samtalet.",
      },
      {
        q: "Hur håller vi varumärket enhetligt?",
        a: "Koncepten skrivs med samma ton för alla enheter. Personerna får vara olika, och det är en del av poängen.",
      },
      {
        q: "Hur fungerar priset för flera enheter?",
        a: "Ni får en offert som utgår från hur många enheter som ska vara med och hur ofta ni vill publicera. Ingen bindningstid.",
      },
    ],
  },
];
