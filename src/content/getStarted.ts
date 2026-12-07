import type { GetStartedContent } from "./types";

export const getStarted: GetStartedContent = {
  seo: {
    title: "Boka ett samtal om TikTok för er verksamhet | LeTrend",
    description:
      "Boka ett samtal med LeTrend. Vi går igenom er restaurang, ert kafé eller er bar och vad ni har att filma med, och ni får en offert efteråt.",
  },

  hero: {
    eyebrow: "Kom igång",
    title: "Boka ett samtal om TikTok för ert ställe",
    lede: "Berätta kort om er verksamhet. Vi hör av oss och bokar en tid.",
  },

  call: {
    title: "I samtalet går vi igenom",
    items: [
      "Ert ställe och vad ni har att filma med",
      "Hur LeTrend fungerar i en vanlig vecka",
      "Vilken takt och vilket paket som passar er",
    ],
  },

  form: {
    nameLabel: "Namn",
    namePlaceholder: "För- och efternamn",
    businessLabel: "Verksamhet",
    businessPlaceholder: "Namn på stället och ort",
    emailLabel: "E-post",
    emailPlaceholder: "namn@exempel.se",
    messageLabel: "Något vi bör veta",
    messagePlaceholder: "Hur många ni är, vad ni har provat, när ni vill börja",
    submit: "Skicka",
    sending: "Skickar",
    note: "Vi använder uppgifterna för att kontakta er om samtalet. Mer om det i integritetspolicyn.",
    error: "Det gick inte att skicka. Försök igen, eller mejla hej@letrend.se.",
    thanksTitle: "Tack, vi hör av oss",
    thanksBody: "Vi läser det ni skrivit och återkommer för att boka en tid.",
  },

  after: {
    eyebrow: "Efter samtalet",
    title: "Så går det vidare",
    steps: [
      {
        title: "Offert",
        body: "Ni får en offert med pris och startdatum.",
      },
      {
        title: "Kort och tillgång",
        body: "När offerten är godkänd lägger ni in ett kort. Då får ni tillgång till LeTrend-appen.",
      },
      {
        title: "Första platsen",
        body: "Er content manager går igenom vad ni har att filma med och fyller planen. Sedan filmar ni.",
      },
    ],
  },

  faq: {
    title: "Före samtalet",
    items: [
      {
        q: "Kostar samtalet något?",
        a: "Nej. Samtalet är till för att se om det passar.",
      },
      {
        q: "Måste vi bestämma oss i samtalet?",
        a: "Nej. Ni får en offert efteråt och bestämmer i lugn och ro.",
      },
      {
        q: "Vad ska vi ha klart innan?",
        a: "Inget särskilt. Det hjälper om ni vet ungefär hur många som kan vara med i klippen.",
      },
      {
        q: "Binder vi oss till något?",
        a: "Nej. Det finns ingen bindningstid, varken före eller efter start.",
      },
    ],
  },
};
