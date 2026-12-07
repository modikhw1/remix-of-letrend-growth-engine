import type { LabContent } from "./types";

export const lab: LabContent = {
  seo: {
    title: "LeTrend Lab: videoförståelse och rendering | LeTrend",
    description:
      "LeTrend Lab bygger videoförståelse, kluster och lågpolyrendering. Renderingen visar hur klippet ska se ut i er lokal, när referensen inte räcker.",
  },

  hero: {
    eyebrow: "LeTrend Lab",
    title: "LeTrend Lab. Tekniken bakom koncepten.",
    lede: "Videoförståelse, kluster och lågpolyrendering. Det som fungerar används redan. Labbet gör det skarpare.",
    primary: { label: "Boka ett samtal", to: "/kom-igang" },
  },

  headlines: [
    { title: "Klipp som går att läsa", body: "Varje klipp i biblioteket är genomgånget en gång, scen för scen." },
    { title: "Missarna räknas", body: "Vi läser det som inte bar lika noga som det som bar." },
    { title: "Tonen är en egen axel", body: "Torr, varm, kaxig eller blyg sorteras för sig, bredvid formatet." },
    { title: "Tempo är också ett format", body: "Samma idé blir en annan sort bara genom klipprytmen." },
    { title: "Scener i lågpoly", body: "Referensklippet visar någon annans lokal. Renderingen visar er." },
    { title: "Samma scen, annan lokal", body: "Disken byts, rekvisitan byts, slagen står kvar." },
    { title: "Manus som byts ut", body: "Samma rörelser, andra repliker, en annan ton." },
    { title: "Människan sist", body: "Inget härifrån når en kund utan att en människa tittat på det." },
  ],

  pipeline: {
    eyebrow: "Från referens till er version",
    title: "Fyra led",
    stages: [
      { label: "01", title: "Referensklippet", body: "Ett riktigt klipp som fungerat någon annanstans." },
      { label: "02", title: "Det motorn läser", body: "Personer, disk, rekvisita, slag och det som bär klippet." },
      { label: "03", title: "Scenen som trådmodell", body: "Klippet brutet i sina delar, utan något av originalets bild." },
      { label: "04", title: "Er version renderad", body: "Scener borttagna eller förlängda, manus utbytt, lokal och rekvisita ersatta med era." },
    ],
  },

  clusters: {
    eyebrow: "Klusterkartan",
    title: "Tusentals klipp, sorterade",
    body: "Varje punkt är ett klipp. Närhet betyder släktskap.",
    labels: [
      "Disken som scen",
      "Torr humor",
      "Rollbyte",
      "Stamgästen",
      "Högt tempo",
      "Tyst reaktion",
      "Före öppning",
    ],
    legendHit: "Träff",
    legendMiss: "Miss",
    disclaimer: "Kartan är en illustration av hur klustren ordnas. Punkterna är inte faktiska klipp.",
  },

  signals: {
    eyebrow: "Videoförståelse",
    title: "Det som läses ut",
    items: [
      "Antal personer",
      "Lokalens delar",
      "Rekvisita",
      "Repliker",
      "Text i bild",
      "Scenlängder",
      "Klipprytm",
      "Var vändningen ligger",
      "Ton",
      "Vad som krävs framför kameran",
    ],
  },

  ongoing: {
    eyebrow: "Pågående",
    title: "På bänken just nu",
    items: [
      { title: "Bättre rendering av lokaler", body: "Fler yttyper, bättre ljus, mer detalj.", status: "Pågår" },
      { title: "Ton som reglage", body: "Samma manus, torrare eller varmare.", status: "Tidigt" },
      { title: "Missar som signal", body: "Vad som gör att ett format slutar bära.", status: "Pågår" },
      { title: "Passform direkt ur klippet", body: "Facket föreslås redan när klippet läses in.", status: "Prövas" },
      { title: "Fler kluster synliga", body: "Mönster som i dag bara finns i data görs tillgängliga.", status: "Pågår" },
    ],
  },

  closing: {
    title: "Labbet stannar inte",
    body: "Det som fungerar flyttar in i tjänsten. Det som är på gång står här.",
  },
};
