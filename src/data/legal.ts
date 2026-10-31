// Villkor och integritetspolicy för LeTrend, på svenska och engelska.
// Samma innehåll gäller för webbplatsen letrend.se och kundportalen app.letrend.se.

export type Lang = "sv" | "en";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface LegalDoc {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export const company = {
  name: "LeTrend AB",
  // Bolaget är under bildning. Sätt organisationsnumret här när det är registrerat.
  orgNr: null as string | null,
  city: "Uppsala",
  email: "hej@letrend.se",
};

const idSv = company.orgNr ? `org.nr ${company.orgNr}` : "under bildning";
const idEn = company.orgNr ? `Swedish company reg. no. ${company.orgNr}` : "company in formation";

const UPDATED_SV = "Senast uppdaterad 31 oktober 2026";
const UPDATED_EN = "Last updated 31 October 2026";

export const privacy: Record<Lang, LegalDoc> = {
  sv: {
    title: "Integritetspolicy",
    updated: UPDATED_SV,
    intro: `Den här policyn beskriver hur ${company.name} (${idSv}, ${company.city}) behandlar personuppgifter på webbplatsen letrend.se och i kundportalen app.letrend.se. ${company.name} är personuppgiftsansvarig.`,
    sections: [
      {
        heading: "1. Vilka uppgifter vi samlar in",
        paragraphs: ["Vi samlar bara in det vi behöver för att leverera tjänsten:"],
        list: [
          "Kontaktuppgifter: namn, e-postadress, telefonnummer och företagsnamn när du kontaktar oss eller blir kund.",
          "Kontouppgifter: inloggning till kundportalen och dina val i den, till exempel vilka scener du markerat som inspelade.",
          "Betalningsuppgifter: hanteras av Stripe. Vi lagrar inga kortuppgifter.",
          "TikTok-data: se avsnitt 2.",
          "Material du delar med oss: lokalfoton och korta referensklipp som används i dina inspelningsbriefer.",
        ],
      },
      {
        heading: "2. TikTok-data och kontokoppling",
        paragraphs: [
          "Som kund kan du koppla ditt TikTok-konto till LeTrend genom att logga in hos TikTok och godkänna åtkomsten (TikTok Login Kit). Vi ber bara om läsbehörigheter:",
        ],
        list: [
          "user.info.basic och user.info.profile: kontots id, användarnamn, visningsnamn och profilbild, så att vi kan visa vilket konto som är kopplat.",
          "user.info.stats: antal följare, gilla-markeringar och videor, som visas i statistiken i din portal.",
          "video.list: dina offentliga videor med visningar, gilla-markeringar, kommentarer och delningar, som vi kopplar till ditt innehållsschema och följer upp över tid.",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "LeTrend kan inte publicera, ändra eller radera något på ditt TikTok-konto. Vi använder datan bara för att leverera tjänsten till dig och säljer den aldrig.",
          "Vi lagrar kontots id, användarnamn, visningsnamn, profilbild, de behörigheter du godkänt och de åtkomstnycklar TikTok ger oss. Nycklarna lagras krypterade och används bara av våra servrar.",
          "Du kan koppla från när som helst under Inställningar i kundportalen, eller i TikTok-appen under appbehörigheter. Då raderas åtkomstnycklarna direkt och vi hämtar ingen mer data via kopplingen. Statistik vi redan hämtat finns kvar i din historik och raderas på begäran (se avsnitt 6).",
          "Om du inte kopplar ditt konto hämtar vi i stället offentligt tillgänglig data om dina videor via en tredjepartsleverantör (RapidAPI).",
        ],
      },
      {
        heading: "3. Varför vi behandlar uppgifterna",
        paragraphs: [
          "Vi behandlar uppgifterna för att fullgöra avtalet med dig (leverera tjänsten, fakturera och ge support), för att uppfylla rättsliga krav (till exempel bokföringslagen) och med stöd av berättigat intresse när vi besvarar förfrågningar via webbplatsen och förbättrar tjänsten.",
        ],
      },
      {
        heading: "4. AI-bearbetning",
        paragraphs: [
          "Vi använder Googles AI-tjänster (Vertex AI och Gemini) för att beskriva miljöer i bilder, ta fram skisser och analysera innehållet i dina publicerade klipp. Vi använder TypeSafe för att jämföra transkriptet av ett publicerat klipp med det planerade konceptet. Vi skapar aldrig bilder eller röster som liknar personerna i dina klipp.",
        ],
      },
      {
        heading: "5. Vilka vi delar uppgifterna med",
        paragraphs: [
          "Vi anlitar följande leverantörer som personuppgiftsbiträden. De får bara behandla uppgifterna för att utföra sina tjänster åt oss:",
        ],
        list: [
          "Supabase: databas och inloggning (EU).",
          "Railway: drift av kundportalen (USA).",
          "Google Cloud: AI-tjänster och fillagring (EU).",
          "Stripe: betalningar och fakturor.",
          "Resend: utskick av e-post.",
          "TypeSafe: jämförelse av klipp mot planerade koncept.",
          "RapidAPI: offentlig TikTok-data för konton som inte är kopplade.",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "När uppgifter överförs utanför EU/EES sker det med de skyddsåtgärder leverantören tillhandahåller, till exempel EU-kommissionens standardavtalsklausuler eller EU–US Data Privacy Framework.",
        ],
      },
      {
        heading: "6. Hur länge vi sparar uppgifterna",
        paragraphs: [
          "Vi sparar uppgifterna så länge du är kund. Bilder, skisser och klipp som hör till dig raderas senast 30 dagar efter att kundkontot avslutats. Bokföringsunderlag sparas i sju år enligt lag. Förfrågningar via webbplatsen som inte leder till ett kundförhållande raderas inom tolv månader.",
        ],
      },
      {
        heading: "7. Dina rättigheter",
        paragraphs: [
          `Du har rätt att få tillgång till, rätta och radera dina personuppgifter, att begära begränsning, att invända mot behandling och att få ut dina uppgifter i ett maskinläsbart format. Kontakta ${company.email}. Du kan också lämna klagomål till Integritetsskyddsmyndigheten (imy.se).`,
        ],
      },
      {
        heading: "8. Cookies",
        paragraphs: [
          "Webbplatsen letrend.se använder inga spårnings- eller analyscookies. Kundportalen använder bara den lagring som krävs för att hålla dig inloggad.",
        ],
      },
      {
        heading: "9. Ändringar och kontakt",
        paragraphs: [
          `Vi uppdaterar policyn när tjänsten ändras och anger datumet överst. Frågor om integritet: ${company.email}, ${company.name}, ${company.city}.`,
        ],
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    updated: UPDATED_EN,
    intro: `This policy describes how ${company.name} (${idEn}, ${company.city}, Sweden) processes personal data on the website letrend.se and in the customer portal app.letrend.se. ${company.name} is the data controller.`,
    sections: [
      {
        heading: "1. What we collect",
        paragraphs: ["We only collect what we need to provide the service:"],
        list: [
          "Contact details: name, email address, phone number and company name when you contact us or become a customer.",
          "Account data: your login to the customer portal and your choices in it, such as which scenes you have marked as recorded.",
          "Payment data: handled by Stripe. We do not store card details.",
          "TikTok data: see section 2.",
          "Material you share with us: photos of your premises and short reference clips used in your recording briefs.",
        ],
      },
      {
        heading: "2. TikTok data and account connection",
        paragraphs: [
          "As a customer you can connect your TikTok account to LeTrend by signing in with TikTok and approving access (TikTok Login Kit). We only request read-only permissions:",
        ],
        list: [
          "user.info.basic and user.info.profile: the account's id, username, display name and avatar, so we can show which account is connected.",
          "user.info.stats: follower, like and video counts, shown in the statistics in your portal.",
          "video.list: your public videos with views, likes, comments and shares, which we match to your content plan and follow over time.",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "LeTrend cannot post, edit or delete anything on your TikTok account. We use the data only to provide the service to you and never sell it.",
          "We store the account's id, username, display name, avatar, the permissions you approved and the access tokens TikTok gives us. Tokens are stored encrypted and are only used by our servers.",
          "You can disconnect at any time under Settings in the customer portal, or in the TikTok app under app permissions. The access tokens are then deleted immediately and we fetch no more data through the connection. Statistics we have already collected remain in your history and are deleted on request (see section 7).",
          "If you do not connect your account, we instead collect publicly available data about your videos through a third-party provider (RapidAPI).",
        ],
      },
      {
        heading: "3. Why we process the data",
        paragraphs: [
          "We process the data to perform our contract with you (deliver the service, invoice and support you), to meet legal obligations (such as Swedish bookkeeping law), and on the basis of legitimate interest when we answer enquiries from the website and improve the service.",
        ],
      },
      {
        heading: "4. AI processing",
        paragraphs: [
          "We use Google's AI services (Vertex AI and Gemini) to describe settings in images, produce sketches and analyse the content of your published clips. We use TypeSafe to compare the transcript of a published clip with the planned concept. We never generate images or voices that resemble the people in your clips.",
        ],
      },
      {
        heading: "5. Who we share data with",
        paragraphs: [
          "We use the following providers as data processors. They may only process the data to provide their services to us:",
        ],
        list: [
          "Supabase: database and sign-in (EU).",
          "Railway: hosting of the customer portal (USA).",
          "Google Cloud: AI services and file storage (EU).",
          "Stripe: payments and invoices.",
          "Resend: sending email.",
          "TypeSafe: comparing clips with planned concepts.",
          "RapidAPI: public TikTok data for accounts that are not connected.",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "When data is transferred outside the EU/EEA, the transfer relies on the safeguards the provider offers, such as the EU Standard Contractual Clauses or the EU–US Data Privacy Framework.",
        ],
      },
      {
        heading: "6. How long we keep data",
        paragraphs: [
          "We keep data for as long as you are a customer. Images, sketches and clips belonging to you are deleted no later than 30 days after your customer account is closed. Accounting records are kept for seven years as required by law. Website enquiries that do not lead to a customer relationship are deleted within twelve months.",
        ],
      },
      {
        heading: "7. Your rights",
        paragraphs: [
          `You have the right to access, correct and delete your personal data, to request restriction, to object to processing and to receive your data in a machine-readable format. Contact ${company.email}. You can also lodge a complaint with the Swedish Authority for Privacy Protection (imy.se).`,
        ],
      },
      {
        heading: "8. Cookies",
        paragraphs: [
          "The website letrend.se uses no tracking or analytics cookies. The customer portal only uses the storage needed to keep you signed in.",
        ],
      },
      {
        heading: "9. Changes and contact",
        paragraphs: [
          `We update this policy when the service changes and show the date at the top. Privacy questions: ${company.email}, ${company.name}, ${company.city}, Sweden.`,
        ],
      },
    ],
  },
};

export const terms: Record<Lang, LegalDoc> = {
  sv: {
    title: "Användarvillkor",
    updated: UPDATED_SV,
    intro: `Villkoren gäller för LeTrends tjänst, webbplatsen letrend.se och kundportalen app.letrend.se. Tjänsten tillhandahålls av ${company.name} (${idSv}, ${company.city}). Genom att använda tjänsten godkänner du villkoren.`,
    sections: [
      {
        heading: "1. Tjänsten",
        paragraphs: [
          "LeTrend hjälper företag att planera och följa upp innehåll på TikTok. Tjänsten omfattar koncept, inspelningsbriefer, stöd från en content manager och en kundportal där du ser din plan och din statistik. Omfattningen bestäms av valt abonnemang och eventuell överenskommen anpassning.",
        ],
      },
      {
        heading: "2. Konto",
        paragraphs: [
          "Du ansvarar för att uppgifterna du lämnar är riktiga och för att hålla dina inloggningsuppgifter hemliga. Kontot är kopplat till ditt företag och får användas av dig och de personer du ger tillgång.",
        ],
      },
      {
        heading: "3. Koppling till TikTok",
        paragraphs: [
          "Du kan koppla ditt företags TikTok-konto till LeTrend. Kopplingen är frivillig och ger LeTrend endast läsbehörighet till kontots profil, statistik och offentliga videor. LeTrend publicerar, ändrar eller raderar aldrig något på ditt konto.",
          "Du får bara koppla ett konto som du äger eller har rätt att företräda. Du kan koppla från när som helst under Inställningar eller i TikTok-appen. Hur vi behandlar datan beskrivs i integritetspolicyn.",
          "TikToks egna villkor gäller för din användning av TikTok. LeTrend är inte anslutet till, sponsrat av eller godkänt av TikTok.",
        ],
      },
      {
        heading: "4. Prenumeration och betalning",
        paragraphs: [
          "Prenumerationen löper tills vidare och debiteras månadsvis i förskott enligt överenskommet pris. Betalning sker via Stripe, och fakturor skickas per e-post och finns i kundportalen. Priser anges i svenska kronor och inkluderar moms om inget annat anges. Försenad betalning kan leda till att tjänsten pausas.",
        ],
      },
      {
        heading: "5. Uppsägning",
        paragraphs: [
          "Du kan säga upp prenumerationen när som helst med verkan från nästa faktureringsperiod. LeTrend kan säga upp eller stänga av tjänsten om villkoren bryts väsentligt eller om betalning uteblir trots påminnelse.",
        ],
      },
      {
        heading: "6. Innehåll och rättigheter",
        paragraphs: [
          "Du behåller alla rättigheter till det innehåll du själv skapar och publicerar. Du får använda de koncept och briefer LeTrend tar fram för ditt företags egna kanaler under och efter avtalstiden.",
          "Du ansvarar för det du publicerar och för att personer som syns i dina klipp har samtyckt. Material du delar med oss används bara för att leverera tjänsten till dig.",
        ],
      },
      {
        heading: "7. Godtagbar användning",
        paragraphs: [
          "Du får inte använda tjänsten i strid med lag eller TikToks villkor, försöka komma åt andra kunders data eller störa tjänstens drift.",
        ],
      },
      {
        heading: "8. Ansvar",
        paragraphs: [
          "LeTrend utför tjänsten med professionell omsorg men garanterar inte resultat i form av visningar, följare eller engagemang, eftersom dessa påverkas av plattformarnas algoritmer och andra faktorer utanför vår kontroll. LeTrend ansvarar inte för indirekta skador eller utebliven vinst, i den utsträckning lagen tillåter.",
        ],
      },
      {
        heading: "9. Personuppgifter",
        paragraphs: ["Vi behandlar personuppgifter enligt vår integritetspolicy."],
      },
      {
        heading: "10. Ändringar",
        paragraphs: [
          "Vi kan uppdatera villkoren. Väsentliga ändringar meddelas per e-post minst 30 dagar innan de börjar gälla.",
        ],
      },
      {
        heading: "11. Tillämplig lag och kontakt",
        paragraphs: [
          `Svensk lag gäller och tvister avgörs av svensk allmän domstol. Frågor om villkoren: ${company.email}.`,
        ],
      },
    ],
  },
  en: {
    title: "Terms of Service",
    updated: UPDATED_EN,
    intro: `These terms apply to the LeTrend service, the website letrend.se and the customer portal app.letrend.se. The service is provided by ${company.name} (${idEn}, ${company.city}, Sweden). By using the service you accept these terms.`,
    sections: [
      {
        heading: "1. The service",
        paragraphs: [
          "LeTrend helps businesses plan and follow up their TikTok content. The service includes content concepts, recording briefs, support from a content manager and a customer portal where you see your plan and your statistics. The scope depends on your subscription and any agreed customisation.",
        ],
      },
      {
        heading: "2. Your account",
        paragraphs: [
          "You are responsible for providing accurate information and for keeping your login details secret. The account belongs to your business and may be used by you and the people you give access.",
        ],
      },
      {
        heading: "3. Connecting TikTok",
        paragraphs: [
          "You can connect your business's TikTok account to LeTrend. Connecting is optional and gives LeTrend read-only access to the account's profile, statistics and public videos. LeTrend never posts, edits or deletes anything on your account.",
          "You may only connect an account you own or are authorised to represent. You can disconnect at any time under Settings or in the TikTok app. How we handle the data is described in the Privacy Policy.",
          "TikTok's own terms apply to your use of TikTok. LeTrend is not affiliated with, sponsored by or endorsed by TikTok.",
        ],
      },
      {
        heading: "4. Subscription and payment",
        paragraphs: [
          "The subscription runs until cancelled and is billed monthly in advance at the agreed price. Payment is handled by Stripe, and invoices are emailed and available in the customer portal. Prices are in Swedish kronor and include VAT unless stated otherwise. Late payment may lead to the service being paused.",
        ],
      },
      {
        heading: "5. Cancellation",
        paragraphs: [
          "You can cancel at any time, effective from the next billing period. LeTrend may terminate or suspend the service if these terms are materially breached or if payment is not made after a reminder.",
        ],
      },
      {
        heading: "6. Content and rights",
        paragraphs: [
          "You keep all rights to the content you create and publish. You may use the concepts and briefs LeTrend produces for your business's own channels during and after the subscription.",
          "You are responsible for what you publish and for making sure people who appear in your clips have given consent. Material you share with us is only used to provide the service to you.",
        ],
      },
      {
        heading: "7. Acceptable use",
        paragraphs: [
          "You may not use the service in breach of the law or TikTok's terms, try to access other customers' data, or disrupt the operation of the service.",
        ],
      },
      {
        heading: "8. Liability",
        paragraphs: [
          "LeTrend performs the service with professional care but does not guarantee results such as views, followers or engagement, which depend on platform algorithms and other factors outside our control. To the extent permitted by law, LeTrend is not liable for indirect damage or loss of profit.",
        ],
      },
      {
        heading: "9. Personal data",
        paragraphs: ["We process personal data according to our Privacy Policy."],
      },
      {
        heading: "10. Changes",
        paragraphs: [
          "We may update these terms. Material changes are announced by email at least 30 days before they take effect.",
        ],
      },
      {
        heading: "11. Governing law and contact",
        paragraphs: [
          `Swedish law applies and disputes are settled by Swedish courts. Questions about these terms: ${company.email}.`,
        ],
      },
    ],
  },
};
