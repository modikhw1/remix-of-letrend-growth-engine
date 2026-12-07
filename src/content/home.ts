import type { HomeContent } from "./types";

export const home: HomeContent = {
  seo: {
    title: "TikTok-marknadsföring för restauranger | LeTrend",
    description:
      "Datadriven TikTok-marknadsföring för restauranger, kaféer och barer. Ni filmar med mobilen i er egen lokal, vi vet vad som ska filmas och när.",
  },

  hero: {
    eyebrow: "Datadriven TikTok-marknadsföring",
    title: "TikTok för restauranger, kaféer och barer som filmar själva",
    lede:
      "Ni spelar in med mobilen, med er egen personal i er egen lokal. Vi vet vad som ska filmas: klipp som redan fungerar, ofta i andra länder, omgjorda till koncept för just er.",
    primary: { label: "Boka ett samtal", to: "/kom-igang" },
    secondary: { label: "Se hur det funkar", to: "/sa-funkar-det" },
    chips: ["Ingen filmare på plats", "Egen content manager", "Klippmallar i appen"],
  },

  ticker: {
    label: "Nyss i andra länder",
    items: [
      "Nytt format · sketch vid disk · sågs först i Storbritannien",
      "Växer · personalen byter roller mitt i tagningen · Sydkorea",
      "Krok · fel beställning, rak min · USA",
      "Tidigt · kocken reagerar utan ett ord · Tyskland",
      "Nytt format · stamgästen sätter betyg · Australien",
      "Växer · första kaffet före öppning · Japan",
      "Anpassas lätt · bartendern förklarar husets regel · Irland",
      "Tidigt · kassan som domare · Nederländerna",
      "Nytt format · disken som scen · Brasilien",
    ],
  },

  what: {
    eyebrow: "Vad LeTrend är",
    title: "Ett system, en människa och en app",
    body: "Bakom varje klipp ni spelar in finns ett system som hittat idén och en människa som gjort den till er. Appen tar hand om klippningen.",
    pillars: [
      {
        title: "Världsmotorn",
        body: "Vårt system samlar klipp som redan fungerar, ofta i andra länder. AI med videoförståelse läser varje klipp och sorterar det efter vad det kräver och varför det bär.",
      },
      {
        title: "Content manager",
        body: "En människa hos oss som ansvarar för just er. Er content manager väljer klipp, skriver om dem till koncept för er lokal och lägger dem i er plan.",
      },
      {
        title: "LeTrend-appen",
        body: "Konceptet öppnas i mobilen. En knapp tar er till en klippmall som håller scenlängderna och visar vad som ska spelas in. Ingen behöver kunna redigera.",
      },
    ],
  },

  engine: {
    eyebrow: "Världsmotorn",
    title: "Tidigt slår dyrt",
    body: "Ett format som redan synts i varje svenskt flöde är förbrukat. Motorn letar där något nyss har fungerat och publiken här inte sett det än.",
    points: [
      {
        title: "Klipp som redan bar",
        body: "Biblioteket består av klipp som faktiskt fungerat hos någon annan. Tusentals är lästa och ordnade i kluster.",
      },
      {
        title: "Läst en gång, på djupet",
        body: "Scener, repliker, vilken sort det är och vad som får det att fungera. Och vad det kräver för att filmas hos er.",
      },
      {
        title: "En människa säger ja",
        body: "En modell föreslår. Er content manager bestämmer. Inget når er utan att en människa har godkänt det.",
      },
    ],
    cta: { label: "Läs om Världsmotorn", to: "/varldsmotorn" },
  },

  modulation: {
    eyebrow: "Ett koncept, tre lokaler",
    title: "Samma idé. Er lokal.",
    body: "Ett klipp från ett bageri i Storbritannien läses ut: två personer, en disk, en produkt, fyra slag. Sedan flyttas idén. Byt lokal och manus och se vad som håller.",
    conceptTitle: "Under disken",
    source: {
      label: "Bageri, Storbritannien",
      caption: "Referensklippet. Vi tar idén, aldrig materialet.",
    },
    modes: { source: "Referens", read: "Det motorn ser", yours: "Er version" },
    readTags: ["2 personer", "en disk", "en produkt", "viskad replik", "fyra slag"],
    venues: [
      {
        id: "kafe",
        label: "Kafé",
        caption: "Kanelbullen blir hemligheten. Baristan bakom disken, stamgästen framför.",
        prop: "Kanelbulle",
      },
      {
        id: "bar",
        label: "Bar",
        caption: "Skålen med jordnötter skjuts fram över bardisken som smuggelgods.",
        prop: "Jordnötter",
      },
      {
        id: "grill",
        label: "Grill",
        caption: "Bearnaisen, det alla redan beställer, viskas fram vid kassan.",
        prop: "Bearnaisesås",
      },
    ],
    beats: [
      { label: "Krok", body: "Gästen frågar vad som är bäst. Vanlig fråga, vanlig disk." },
      { label: "Upplägg", body: "Personalen ser sig om, lutar sig fram och sänker rösten." },
      {
        label: "Vändning",
        body: "Under disken kommer det mest vanliga på menyn, framtaget som smuggelgods.",
      },
      {
        label: "Poäng",
        body: "Gästen spelar med hela vägen ut. Produkten har varit i bild hela tiden.",
      },
    ],
    scripts: [
      {
        id: "torr",
        label: "Torr",
        subtitles: [
          "Vad är bäst här, egentligen?",
          "Det säger jag inte högt.",
          "Den här. Men du har den inte från mig.",
          "Jag har aldrig varit här.",
        ],
      },
      {
        id: "agentfilm",
        label: "Agentfilm",
        subtitles: [
          "Jag har hört att ni har något särskilt.",
          "Vem skickade dig?",
          "Samma som alla beställer. Säg inget.",
          "Det här mötet har aldrig ägt rum.",
        ],
      },
    ],
    venueLabel: "Lokal",
    scriptLabel: "Manus",
    labNote:
      "3D-förhandsvisningen kommer från LeTrend Lab och är pågående arbete. Det ni får i dag är konceptet i appen.",
    cta: { label: "Så tänker vi om originalitet", to: "/originalitet" },
  },

  how: {
    eyebrow: "Så funkar det",
    title: "Från idé till publicerat klipp",
    body: "Det mesta av arbetet är gjort innan ni tar fram mobilen. Er tid går till det ni redan kan: att vara er själva bakom disken.",
    steps: [
      {
        title: "Vi hittar det som fungerar",
        body: "Motorn samlar klipp som bär i andra länder. Er content manager väljer det som passar det ni har att filma med.",
        who: "Motorn och er content manager",
        mock: "bibliotek",
      },
      {
        title: "Ni får ett koncept",
        body: "Vad som händer, varför det fungerar och scenerna i ordning, med repliker och text i bild. Skrivet för er lokal.",
        who: "Er content manager",
        mock: "koncept",
      },
      {
        title: "Ni filmar med mallen",
        body: "Öppna konceptet i LeTrend-appen. Klippmallen håller scenlängderna och visar vad som ska spelas in i varje scen.",
        who: "Ni",
        mock: "nu",
      },
      {
        title: "Vi ser hur det gick",
        body: "Era publicerade klipp samlas, nyast först. Det styr vad som hamnar i planen härnäst.",
        who: "Ni publicerar, vi följer upp",
        mock: "resultat",
      },
    ],
    cta: { label: "Läs hela gången", to: "/sa-funkar-det" },
  },

  cost: {
    eyebrow: "Varför det kostar mindre",
    title: "Lägre kostnad, samma hantverk",
    body: "En contentbyrå tar betalt för hela kedjan. Hos oss filmar ni själva och klipper med mallen. Det dyraste ledet försvinner. Idéarbetet och planen blir kvar.",
    agency: {
      label: "Contentbyrå",
      parts: [
        { label: "Strategi", note: "Möten, målgrupp, kanalplan", weight: 10 },
        { label: "Idé och manus", note: "Koncept och repliker", weight: 15 },
        { label: "Filmare på plats", note: "Inspelningsdagar i er lokal", weight: 30 },
        { label: "Resor och utrustning", note: "Kamera, ljus, ljud och restid", weight: 15 },
        { label: "Redigering", note: "Klippning, text och ljud", weight: 20 },
        { label: "Projektledning", note: "Samordning och avstämningar", weight: 10 },
      ],
    },
    letrend: {
      label: "LeTrend",
      parts: [
        { label: "Strategi", note: "Passform och takt, satta en gång och justerade löpande", weight: 10 },
        { label: "Idé och manus", note: "Klipp som redan fungerat, omskrivna för er", weight: 25 },
        { label: "Plan och uppföljning", note: "Er content manager håller ordning", weight: 15 },
        { label: "Inspelning", note: "Ni, med mobilen och mallen", weight: 25, yours: true },
        { label: "Klippning", note: "Ni, med mobilen och mallen", weight: 25, yours: true },
      ],
    },
    footnote: "Staplarna visar hur arbetet fördelas. De är inget prisexempel.",
  },

  compare: {
    eyebrow: "Jämför",
    title: "Fyra sätt att få klipp gjorda",
    body: "Alla har sin plats. Skillnaden ligger i vem som gör vad.",
    table: {
      columns: ["Contentbyrå", "Frilansande kreatör", "Göra själv", "LeTrend"],
      highlight: 3,
      rows: [
        {
          label: "Vem hittar idéerna",
          values: ["Byrån, ofta i möten", "Kreatören", "Ni, när tid finns", "Er content manager, ur motorn"],
        },
        {
          label: "Vem filmar",
          values: ["Byråns filmare, på bokade dagar", "Kreatören", "Ni", "Ni, med er egen personal"],
        },
        {
          label: "Vem klipper",
          values: ["Byrån", "Kreatören", "Ni, med det verktyg ni kan", "Ni, med klippmallen i appen"],
        },
        {
          label: "Hur tidigt ni får formaten",
          values: ["Beror på byrån", "Beror på kreatören", "När de syns i ert flöde", "Ofta innan de nått Sverige"],
        },
        {
          label: "Vad ni betalar för",
          values: [
            "Strategi, idé, inspelning, resor och redigering",
            "Inspelning och klipp, per uppdrag",
            "Er egen tid",
            "Idéer, koncept, plan och uppföljning",
          ],
        },
        {
          label: "Tid ni lägger",
          values: ["Möten och inspelningsdagar", "Brief och granskning", "Idé, inspelning och klippning", "Inspelning med mallen"],
        },
        {
          label: "Hur det följs upp",
          values: ["Rapport, ofta månadsvis", "Sällan, uppdraget är klart", "Om ni hinner", "Hur det gick, klipp för klipp"],
        },
        {
          label: "Bindningstid",
          values: ["Vanligt med avtalstid", "Per uppdrag", "Ingen", "Ingen"],
        },
      ],
      footnote:
        "Jämförelsen är allmän. Byråer och kreatörer arbetar olika, och en byrå kan ta hand om hela produktionen åt er, vilket vi inte gör.",
    },
    cta: { label: "Jämför med en contentbyrå", to: "/jamfor/contentbyra" },
  },

  examples: {
    eyebrow: "Exempel",
    title: "Så kan ett koncept se ut hos er",
    body: "Exempelsidan visar koncept för verksamheter som inte är våra kunder: idén, var den kom ifrån och vad som ändrades för att den skulle passa.",
    cta: { label: "Se exemplen", to: "/exempel" },
  },

  originality: {
    eyebrow: "Originalitet",
    title: "Idén är lånad. Klippet är ert.",
    body: "Format och skämt vandrar mellan konton och länder. Vi tar premissen, strukturen och rytmen, skriver om manuset, och ni spelar in allt på nytt hos er.",
    cta: { label: "Läs hur vi resonerar", to: "/originalitet" },
  },

  pricing: {
    eyebrow: "Priser",
    title: "Tre paket, ingen bindningstid",
    body: "Tre paket som skiljer sig i takt och i hur mycket vi anpassar. Från 4 999 kr i månaden. Ni får en offert med pris och startdatum efter samtalet.",
    cta: { label: "Se priserna", to: "/priser" },
  },

  faq: {
    title: "Vanliga frågor",
    items: [
      {
        q: "Måste vi vara bra framför kameran?",
        a: "Nej. Er content manager vet vad var och en klarar och väljer koncept efter det. Många klipp bärs av en enda replik eller en min.",
      },
      {
        q: "Hur mycket tid tar det i veckan?",
        a: "Det beror på takten. Ni vet vad som ska spelas in innan ni börjar, och konceptet visar hur många som behöver vara med. Planeringen gör vi.",
      },
      {
        q: "Kopierar ni andras TikTok-klipp?",
        a: "Vi tar idén: premissen, strukturen, rytmen. Vi laddar aldrig upp någon annans klipp. Ni spelar in allt på nytt, med era ord.",
      },
      {
        q: "Använder ni AI-genererade klipp?",
        a: "Nej. Varje klipp spelas in av er, i er lokal. AI läser och sorterar klipp i vårt bibliotek. Den gör aldrig bild eller röst.",
      },
      {
        q: "Vad är skillnaden mot en TikTok-byrå?",
        a: "En byrå skickar ofta en filmare och klipper åt er. Hos oss filmar ni själva och klipper med en mall. Idéarbetet och planen gör vi.",
      },
      {
        q: "Finns det bindningstid?",
        a: "Nej. Ni betalar månad för månad med kort, och det finns ingen bindningstid.",
      },
    ],
    cta: { label: "Fler frågor och svar", to: "/fragor" },
  },

  final: {
    title: "Ni filmar. Vi vet vad.",
    body: "Boka ett samtal. Vi går igenom ert ställe, vad ni har att filma med och hur en plan kan se ut för er.",
  },
};
