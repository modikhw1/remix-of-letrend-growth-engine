import type { HomeContent } from "./types";

export const home: HomeContent = {
  seo: {
    title: "TikTok för restauranger, kaféer och barer | LeTrend",
    description:
      "Ni filmar i er lokal med mobilen. LeTrend ger er koncept byggda på klipp som redan fungerat i andra länder, omgjorda för er restaurang, kafé eller bar.",
  },

  hero: {
    eyebrow: "tiktok för restaurangbranschen",
    title: "TikTok-marknadsföring för restauranger, kaféer och barer",
    lede:
      "Er personal filmar med mobilen i er lokal. Vi levererar idéerna: klipp som redan fungerat i andra länder, omgjorda till koncept som är färdiga att spela in.",
    primary: { label: "Boka ett samtal", to: "/kom-igang" },
    secondary: { label: "Så funkar det", to: "/sa-funkar-det" },
    chips: ["Ni filmar, vi planerar", "Egen content manager", "Klippmall i mobilen"],
    notes: { source: "klippet som fungerade", yours: "samma scen, er lokal" },
  },

  what: {
    eyebrow: "tre delar",
    title: "Motor, människa och mall",
    body: "Varje klipp ni publicerar börjar med en idé som redan bar någon annanstans. En människa gör den till er, och appen tar hand om klippningen.",
    pillars: [
      {
        title: "Världsmotorn",
        body: "Tusentals klipp som fungerat i andra länder, lästa av AI med videoförståelse. Sorterade efter vad de kräver och varför de bär.",
      },
      {
        title: "Content manager",
        body: "En person hos oss som ansvarar för just er. Väljer klipp ur biblioteket, skriver manus för er lokal och lägger allt i er plan.",
      },
      {
        title: "LeTrend-appen",
        body: "Konceptet öppnas i mobilen. Klippmallen håller scenlängderna, visar vad som ska filmas och klipper åt er. Ingen behöver kunna redigera.",
      },
    ],
    photoNote: "en mobil räcker",
  },

  people: {
    eyebrow: "bakom koncepten",
    title: "En människa som kan flödet väljer åt er",
    body: "Er content manager ser skillnad på ett format som är på väg upp och ett som redan setts för många gånger. Motorn samlar klippen. Människan bestämmer vad som passar.",
    notes: ["nya klipp att gå igenom", "det här funkar hos dem"],
    cta: { label: "Så jobbar en content manager", to: "/plattformen/content-manager" },
  },

  engine: {
    eyebrow: "världsmotorn",
    title: "Tidigt slår dyrt",
    body: "Ett format som alla redan sett är förbrukat. Motorn letar där något nyss fungerat, i ett land där publiken här inte sett det.",
    points: [
      {
        title: "Klipp som redan fungerat",
        body: "Biblioteket bygger på klipp som faktiskt bar hos någon annan. Tusentals, lästa och ordnade i kluster.",
      },
      {
        title: "AI läser varje klipp en gång",
        body: "Scener, repliker, tempo, vad som bär det och vad det kräver för att filmas. Sorterat och sökbart.",
      },
      {
        title: "En människa säger ja",
        body: "Modellen föreslår. Er content manager avgör. Inget når er plan utan att en människa sagt ja.",
      },
    ],
    cta: { label: "Mer om Världsmotorn", to: "/varldsmotorn" },
  },

  modulation: {
    eyebrow: "ett klipp, tre lokaler",
    title: "Samma idé. Er lokal.",
    body: "Elviras i Uppsala. Två i personalen skvallrar bakom baren, en gäst kliver in, båda slår om till leende. Motorn läser vad som bär klippet: positionen, dörren, ansiktsuttrycket. Men ett referensklipp visar någon annans lokal och personal. För att visa hur det ska se ut hos er renderas scenen i lågpoly, med ny bakgrund och nytt manus.",
    conceptTitle: "Dagens viktigaste personalmöte",
    source: {
      label: "Elviras, Uppsala",
      caption: "Personalen skvallrar. En gäst dyker upp. Leendet slås på.",
      credit: "Källa: @restaurangelviras",
    },
    modes: { source: "Referensen", read: "Vad motorn ser", yours: "Er version" },
    notes: { source: "originalet från elviras", read: "så bryts det ner", yours: "redo att filma" },
    readTags: ["2 vid disken", "händer i arbete", "dörröppning", "text i bild", "4 slag"],
    venues: [
      { id: "kafe", label: "Kafé", caption: "Två baristor vid disken, kanelbullen i montern. Morgonens första gäst.", prop: "Kanelbulle" },
      { id: "bar", label: "Bar", caption: "Er bardisk, era flaskor, ert ljus. Samma uppställning, annan lokal.", prop: "Jordnötter" },
      { id: "grill", label: "Grill", caption: "Lunchrusning vid kassan. Skvallret hinner precis före nästa beställning.", prop: "Bearnaisesås" },
    ],
    beats: [
      { label: "Skvallret", body: "Två i personalen står tätt bakom disken. Det handlar inte om jobbet." },
      { label: "Händerna", body: "Rutinarbete med händerna medan samtalet pågår. Närbild, en sekund." },
      { label: "Gästen", body: "Dörren. Klippet byter perspektiv till vad personalen ser." },
      { label: "Leendet", body: "Båda vinkar och slår om. Skvallret har aldrig hänt." },
    ],
    scripts: [
      {
        id: "motet",
        label: "Personalmötet",
        subtitles: [
          "POV: mitt i dagens viktigaste personalmöte",
          "POV: mitt i dagens viktigaste personalmöte",
          "POV: mitt i dagens viktigaste personalmöte",
          "Hej, välkommen in",
        ],
      },
      {
        id: "stammisen",
        label: "Stammisen",
        subtitles: [
          "När man pratar om stammisen",
          "och är inne på detaljerna",
          "och stammisen kliver in",
          "Nä men hej, vi pratade just om dig",
        ],
      },
    ],
    venueLabel: "Byt lokal",
    scriptLabel: "Byt manus",
    controls: { play: "Spela", pause: "Pausa" },
    labNote:
      "Referensklippet visar någon annans lokal. Renderingen tar bort scener, förlänger andra och byter manus, så att ni ser er version. Koncept som går att filma precis som referensen renderas inte.",
    cta: { label: "Så tänker vi om originalitet", to: "/originalitet" },
  },

  how: {
    eyebrow: "så ser det ut",
    title: "Det mesta är gjort innan ni filmar",
    body: "Allt idéarbete, all planering och alla manus ligger klara i appen. Skärmarna visar Elviras i Uppsala med deras riktiga klipp.",
    steps: [
      {
        title: "Öppna appen",
        body: "Överst: vad som ska filmas nu, med förhandsvisning och sista dag. Passar det inte finns alternativ att byta till.",
        who: "Ni",
        mock: "nu",
      },
      {
        title: "Läs konceptet",
        body: "Referensen och er version sida vid sida. Varför klippet fungerar, scenerna i ordning, repliker och text i bild.",
        who: "Skrivet av er content manager",
        mock: "koncept",
      },
      {
        title: "Filma med mallen",
        body: "En scen i taget. Mallen visar hur bilden ska se ut och håller längden. När sista scenen är tagen är klippet klippt.",
        who: "Ni",
        mock: "inspelning",
      },
      {
        title: "Se hur det gick",
        body: "Era publicerade klipp samlade, nyast först. Resultaten styr vad som hamnar i planen härnäst.",
        who: "Ni publicerar, vi följer upp",
        mock: "resultat",
      },
    ],
    cta: { label: "Läs hela gången", to: "/sa-funkar-det" },
  },

  cost: {
    eyebrow: "varför det kostar mindre",
    title: "Lägre kostnad, samma hantverk",
    body: "En contentbyrå tar betalt för hela kedjan: strategi, filmare, resor, utrustning, klippning. Hos oss filmar ni själva och klipper med mallen. Det dyraste ledet försvinner. Idéarbetet och planen blir kvar.",
    agency: {
      label: "Contentbyrå",
      parts: [
        { label: "Strategi", note: "Möten, målgrupp, kanalplan", weight: 10 },
        { label: "Idé och manus", note: "Koncept, scener och repliker", weight: 15 },
        { label: "Filmare på plats", note: "Inspelningsdagar i er lokal", weight: 30 },
        { label: "Resor och utrustning", note: "Kamera, ljus, ljud, restid", weight: 15 },
        { label: "Redigering", note: "Klippning, text, ljud", weight: 20 },
        { label: "Projektledning", note: "Samordning och avstämningar", weight: 10 },
      ],
    },
    letrend: {
      label: "LeTrend",
      parts: [
        { label: "Strategi", note: "Passform och takt, satta en gång och justerade löpande", weight: 10 },
        { label: "Idé och manus", note: "Koncept byggda på klipp som redan fungerat", weight: 25 },
        { label: "Plan och uppföljning", note: "Er content manager håller ordning", weight: 15 },
        { label: "Inspelning", note: "Ni filmar med mobilen och mallen", weight: 25, yours: true },
        { label: "Klippning", note: "Mallen klipper åt er", weight: 25, yours: true },
      ],
    },
    footnote: "Staplarna visar hur arbetet fördelas, inte pris.",
  },

  compare: {
    eyebrow: "jämför",
    title: "Fyra sätt att göra TikTok-klipp",
    body: "Alla har sin plats. Skillnaden är vem som gör vad.",
    table: {
      columns: ["Contentbyrå", "Frilansande kreatör", "Göra själv", "LeTrend"],
      highlight: 3,
      rows: [
        {
          label: "Vem hittar idéerna",
          values: ["Byrån, i möten", "Kreatören", "Ni, när tid finns", "Er content manager, ur motorn"],
        },
        {
          label: "Vem filmar",
          values: ["Byråns filmare, bokade dagar", "Kreatören", "Ni", "Ni, er personal"],
        },
        {
          label: "Vem klipper",
          values: ["Byrån", "Kreatören", "Ni", "Ni, med klippmallen"],
        },
        {
          label: "Hur tidigt ni får formaten",
          values: ["Beror på byrån", "Beror på kreatören", "När de dyker upp i ert flöde", "Ofta innan de nått Sverige"],
        },
        {
          label: "Vad ni betalar för",
          values: [
            "Strategi, inspelning, resor, redigering",
            "Inspelning och klipp, per uppdrag",
            "Er egen tid",
            "Idéer, koncept, plan, uppföljning",
          ],
        },
        {
          label: "Tid ni lägger",
          values: ["Möten och inspelningsdagar", "Brief och granskning", "Idé, inspelning, klippning", "Inspelning med mallen"],
        },
        {
          label: "Hur det följs upp",
          values: ["Rapport, ofta månadsvis", "Sällan", "Om ni hinner", "Klipp för klipp i appen"],
        },
        {
          label: "Bindningstid",
          values: ["Vanligt med avtal", "Per uppdrag", "Ingen", "Ingen"],
        },
      ],
      footnote:
        "Jämförelsen är allmän. Byråer och kreatörer arbetar olika. En byrå kan sköta hela produktionen, vilket vi inte gör.",
    },
    cta: { label: "Jämför med en contentbyrå", to: "/jamfor/contentbyra" },
  },

  examples: {
    eyebrow: "exempel",
    title: "Så kan det se ut hos er",
    body: "Exempelsidan visar koncept för verksamheter som inte är våra kunder: idén, var den kommer ifrån och vad som ändrades för att passa.",
    cta: { label: "Se exemplen", to: "/exempel" },
  },

  originality: {
    eyebrow: "originalitet",
    title: "Idén är lånad. Klippet är ert.",
    body: "Format och skämt vandrar mellan konton och länder. Vi tar premissen och rytmen, skriver manuset på nytt, och ni spelar in allt i er lokal.",
    cta: { label: "Läs hur vi resonerar", to: "/originalitet" },
  },

  pricing: {
    eyebrow: "priser",
    title: "Fasta priser, ingen bindningstid",
    body: "Lugn 2 999 kr i månaden, Stadig 4 999 kr, Tät i offert. Skillnaden är takten och hur djupt vi skriver om koncepten. Ingen bindningstid.",
    cta: { label: "Se priserna", to: "/priser" },
  },

  faq: {
    title: "Vanliga frågor",
    items: [
      {
        q: "Måste vi vara bra framför kameran?",
        a: "Nej. Er content manager vet vad var och en klarar och väljer koncept efter det. Många klipp bärs av en enda replik eller ett ansiktsuttryck.",
      },
      {
        q: "Hur mycket tid tar det i veckan?",
        a: "Beror på takten ni väljer. Ni vet vad som ska filmas innan ni börjar, och konceptet visar hur många som behövs. Planeringen gör vi.",
      },
      {
        q: "Kopierar ni andras klipp?",
        a: "Vi tar idén: premissen, strukturen, rytmen. Vi laddar aldrig upp någon annans klipp. Allt spelas in av er, med era ord.",
      },
      {
        q: "Används AI för att göra klipp?",
        a: "Nej. Varje klipp filmas av er i er lokal. AI läser och sorterar klipp i vårt bibliotek. Den gör aldrig bild, och ingen AI-röst förekommer i det som publiceras.",
      },
      {
        q: "Vad är skillnaden mot en contentbyrå?",
        a: "En byrå skickar en filmare och klipper åt er. Hos oss filmar ni själva med en mall. Idéarbetet och planen sköter vi.",
      },
      {
        q: "Finns det bindningstid?",
        a: "Nej. Månadsvis kortbetalning, ingen bindningstid.",
      },
    ],
    cta: { label: "Fler frågor och svar", to: "/fragor" },
  },

  final: {
    title: "Ni filmar. Vi vet vad.",
    body: "Boka ett samtal. Vi går igenom ert ställe, vad ni har att filma med och hur en plan kan se ut.",
  },
};
