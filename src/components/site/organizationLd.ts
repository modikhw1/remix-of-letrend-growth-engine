import { SITE_URL } from "@/config";

/** Strukturerad data om företaget. Används på startsidan och Om oss. */
export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organisation`,
  name: "LeTrend",
  url: SITE_URL,
  logo: `${SITE_URL}/let-logo.png`,
  email: "hej@letrend.se",
  address: { "@type": "PostalAddress", addressLocality: "Uppsala", addressCountry: "SE" },
  areaServed: "SE",
};
