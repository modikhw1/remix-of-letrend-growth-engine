import type { LabContent } from "./types";

export const lab: LabContent = {
  seo: {
    title: "LeTrend Lab: videoförståelse och 3D | LeTrend",
    description:
      "LeTrend Lab är där vi utvecklar videoförståelse, kluster och 3D-förhandsvisningar av koncept. Pågående arbete, inget som ingår i tjänsten i dag.",
  },

  hero: {
    eyebrow: "LeTrend Lab",
    title: "LeTrend Lab. Det vi bygger nu.",
    lede: "Videoförståelse, kluster och scener i lågpoly. Det mesta här är pågående arbete.",
    primary: { label: "Boka ett samtal", to: "/kom-igang" },
  },

  headlines: [
    { title: "Klipp som går att läsa", body: "Varje klipp i biblioteket är genomgånget en gång, scen för scen." },
    { title: "Missarna räknas", body: "Vi läser det som inte bar lika noga som det som bar." },
    { title: "Tonen är en egen axel", body: "Torr, varm, kaxig eller blyg sorteras för sig, bredvid formatet." },
    { title: "Tempo är också ett format", body: "Samma idé blir en annan sort bara genom klipprytmen." },
    { title: "Scener i lågpoly", body: "Ett referensklipp byggs upp som en enkel 3D-scen." },
    { title: "Samma scen, annan lokal", body: "Disken byts, rekvisitan byts, slagen står kvar." },
    { title: "Manus som byts ut", body: "Samma rörelser, andra repliker, en annan ton." },
    { title: "Människan sist", body: "Inget härifrån når en kund utan att en människa tittat på det." },
  ],

  pipeline: {
    eyebrow: "Från referens till er version",
    title: "Fyra led",
    stages: [
      { label: "01", title: "Referens", body: "Ett klipp som fungerat någon annanstans." },
      { label: "02", title: "Läsning", body: "Personer, disk, rekvisita, slag. Och det som bär." },
      { label: "03", title: "Rendering", body: "Scenen byggs upp i lågpoly, utan något av originalets bild." },
      { label: "04", title: "Anpassning", body: "Ny lokal, ny rekvisita, nytt manus." },
    ],
  },

  clusters: {
    eyebrow: "Klusterkartan",
    title: "Tusentals klipp, i ordning",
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
      { title: "3D-förhandsvisning av koncept", body: "Se scenen innan ni filmar den.", status: "Prövas" },
      { title: "Byte av lokal i scenen", body: "Samma slag, er disk.", status: "Pågår" },
      { title: "Ton som reglage", body: "Samma manus, torrare eller varmare.", status: "Tidigt" },
      { title: "Missar som signal", body: "Vad som gör att ett format slutar bära.", status: "Pågår" },
      { title: "Passform direkt ur klippet", body: "Facket föreslås redan när klippet läses in.", status: "Prövas" },
    ],
  },

  closing: {
    title: "Det mesta här är inte klart",
    body: "Det som håller flyttar in i tjänsten när det gör nytta för en kund. Fram till dess står det här.",
  },
};
