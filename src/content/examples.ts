// OBS: byt till de verksamheter ägaren väljer. Dessa är exempel och inte kunder.
import type { ExamplesContent } from "./types";

export const examples: ExamplesContent = {
  seo: {
    title: "Exempel: så lägger vi upp TikTok-arbetet | LeTrend",
    description:
      "Två verksamheter i Uppsala, tre TikTok-koncept var: så skulle LeTrend lägga upp arbetet. Exempel vi tagit fram själva, verksamheterna är inte kunder.",
  },
  hero: {
    eyebrow: "Exempel från Uppsala",
    title: "Så skulle vi lägga upp TikTok för två ställen",
    lede: "Vi har valt två verksamheter i Uppsala och skrivit tre koncept var, ett i varje fack. Ungefär så kan en första plan börja.",
    primary: { label: "Boka ett samtal", to: "/kom-igang" },
    secondary: { label: "Läs om koncepten", to: "/plattformen/koncept" },
  },
  disclaimer:
    "Det här är exempel som vi har tagit fram för att visa hur vi arbetar. Johannesgrillen och Crêperie Avli är inte kunder hos LeTrend och har inte medverkat. Det vi skriver om deras lokaler och personal är antaganden.",
  businesses: [
    {
      id: "johannesgrillen",
      name: "Johannesgrillen",
      type: "Gatukök",
      city: "Uppsala",
      handle: "",
      intro:
        "Ett litet gatukök med lucka och trångt kök, omtyckt av studenter. Långa köer vid högtider och lugnare vardagar.",
      conditions: [
        "Vi antar att en eller två personer jobbar samtidigt",
        "Luckan är den naturliga scenen, med gästen på ena sidan och personalen på den andra",
        "Köket är troligen för trångt för mer än en person i bild åt gången",
        "Kön vid högtider kan bli en tillgång, om de som står där vill vara med",
        "Vi utgår från att vardagskvällarna ger tid att filma",
      ],
      concepts: [
        {
          title: "Beställningen är redan klar",
          origin: "USA, food truck",
          lane: "som-det-ar",
          premise:
            "Personalen har beställningen klar innan gästen hunnit säga något. Gästen byter till något annat för att testa, och det står också klart.",
          adapted:
            "Strukturen är orörd. Luckan ersätter food truckens fönster och replikerna skrivs på svenska.",
          scenes: [
            "Krok: gästen kliver fram till luckan",
            "Upplägg: en påse glider ut innan gästen sagt något",
            "Vändning: gästen ber om något annat för att testa",
            "Poäng: det står redan på disken",
          ],
        },
        {
          title: "Kön har regler",
          origin: "Storbritannien, kebabkiosk",
          lane: "anpassa",
          premise:
            "Någon i personalen går längs kön och förklarar dess oskrivna regler med fullt allvar.",
          adapted:
            "I originalet var det sent en helgkväll. Här blir det kön vid en högtid, med studenter i kön som spelar med.",
          scenes: [
            "Krok: lång kö, text i bild om att kön har regler",
            "Upplägg: personalen går längs kön med en lapp",
            "Vändning: den som tvekar vid luckan får börja om",
            "Avslut: någon i kön går tyst och ställer sig sist",
          ],
        },
        {
          title: "Köket för en",
          origin: "Sydkorea, gatukök",
          lane: "bygg-om",
          premise:
            "Två personer försöker jobba i ett kök där det bara finns plats för en. Varje rörelse blir en koreografi.",
          adapted:
            "Originalet var filmat ovanifrån i ett större kök, till musik. Vi byggde om det till en sketch med repliker där trängseln är skämtet, filmad genom luckan.",
          scenes: [
            "Krok: mobilen i luckan, två personer i ett kök för en",
            "Upplägg: båda behöver samma hylla samtidigt",
            "Vändning: de byter plats med en inövad snurr",
            "Avslut: gästen i luckan applåderar",
          ],
        },
      ],
    },
    {
      id: "creperie-avli",
      name: "Crêperie Avli",
      type: "Crêperie",
      city: "Uppsala",
      handle: "",
      intro: "En crêperie med innergård och uteservering, mitt i Uppsala.",
      conditions: [
        "Vi antar att plåten syns för gästerna och att den som står där kan prata medan hen jobbar",
        "Innergården ger dagsljus och en fond som få andra har, åtminstone under säsong",
        "Uteserveringen är troligen stängd eller lugn delar av året, så en del koncept behöver fungera inomhus",
        "Vi utgår från att två personer kan vara med samtidigt",
      ],
      concepts: [
        {
          title: "Första crêpen",
          origin: "Kanada, våffelkafé",
          lane: "som-det-ar",
          premise:
            "Den nya i personalen ska vända sin första crêpe medan kollegorna står och tittar. Ingen säger något. Det tar för lång tid.",
          adapted:
            "Ingenting behövde ändras. Plåten, kollegorna och tystnaden finns redan där.",
          scenes: [
            "Krok: text i bild, första crêpen",
            "Upplägg: kollegorna samlas bakom en i taget",
            "Vändning: crêpen vänds och alla håller andan",
            "Avslut: någon nickar och går därifrån utan ett ord",
          ],
        },
        {
          title: "Beställningen på franska",
          origin: "USA, bageri",
          lane: "anpassa",
          premise:
            "En gäst försöker beställa på skolfranska. Personalen svarar på allt bredare uppländska.",
          adapted:
            "I originalet var det italienska på ett bageri. Här blir det franska, eftersom det är en crêperie, och svaren kommer på dialekt.",
          scenes: [
            "Krok: gästen harklar sig vid disken",
            "Upplägg: en lång och osäker beställning på franska",
            "Vändning: svaret kommer på bred uppländska",
            "Poäng: gästen fortsätter ändå på franska",
          ],
        },
        {
          title: "Den hemliga innergården",
          origin: "Italien, trattoria",
          lane: "bygg-om",
          premise:
            "Personalen behandlar innergården som en hemlighet som bara stammisar känner till.",
          adapted:
            "Originalet var en sketch om turister i en gränd. Vi byggde om det till en viskande visning genom lokalen ut till gården, med en kollega som spelar gäst.",
          scenes: [
            "Krok: en kollega viskar till gästen att hen vill visa något",
            "Upplägg: de smyger genom lokalen",
            "Vändning: dörren öppnas mot innergården",
            "Avslut: gästen viskar tillbaka och undrar varför de viskar",
          ],
        },
      ],
    },
  ],
  closing: {
    eyebrow: "Er tur",
    title: "Vi gör samma sak för er",
    body: "På första samtalet går vi igenom vad ni har att filma med. Sedan får ni se de första koncepten.",
  },
};
