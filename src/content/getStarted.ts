import type { GetStartedContent } from "./types";

export const getStarted: GetStartedContent = {
  seo: {
    title: "Boka samtal om TikTok för restauranger | LeTrend",
    description:
      "Boka ett samtal med LeTrend. Vi går igenom er restaurang, ert kafé eller er bar, tittar på vad ni har att filma med och skickar en offert.",
  },

  hero: {
    eyebrow: "kom igång",
    title: "Boka ett samtal om TikTok för ert ställe",
    lede: "Berätta kort om er verksamhet. Vi hör av oss och bokar en tid.",
  },

  call: {
    title: "I samtalet går vi igenom",
    items: [
      "Ert ställe: lokal, personal, vad ni har att filma med",
      "Hur LeTrend ser ut i en vanlig vecka",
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
    note: "Vi använder uppgifterna för att kontakta er. Mer i integritetspolicyn.",
    error: "Det gick inte att skicka. Försök igen, eller mejla hej@letrend.se.",
    thanksTitle: "Tack, vi hör av oss",
    thanksBody: "Vi läser det ni skrivit och återkommer med en tid.",
  },

  after: {
    eyebrow: "efter samtalet",
    title: "Så går det vidare",
    steps: [
      {
        title: "Offert",
        body: "Ni får en offert med pris och startdatum.",
      },
      {
        title: "Kort och tillgång",
        body: "Godkänn offerten och lägg in ett kort. Då öppnas LeTrend-appen.",
      },
      {
        title: "Första platsen i planen",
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
        q: "Måste vi bestämma oss direkt?",
        a: "Nej. Ni får en offert efteråt och bestämmer i lugn och ro.",
      },
      {
        q: "Vad ska vi ha klart innan?",
        a: "Inget särskilt. Det hjälper om ni vet ungefär vilka som kan vara med i bild.",
      },
      {
        q: "Binder vi oss till något?",
        a: "Nej. Ingen bindningstid, varken före eller efter start.",
      },
    ],
  },
};
