import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { SITE_URL } from "@/config";
import type { Faq, Seo as SeoData } from "@/content/types";

interface SeoProps {
  seo: SeoData;
  /** Frågor som ska ut som FAQPage. */
  faq?: Faq[];
  /** Brödsmulor utöver startsidan, t.ex. [{ name: "Priser", to: "/priser" }]. */
  crumbs?: { name: string; to: string }[];
  /** Extra strukturerad data. */
  jsonLd?: Record<string, unknown>[];
  noindex?: boolean;
}

const Seo = ({ seo, faq, crumbs, jsonLd = [], noindex }: SeoProps) => {
  const { pathname } = useLocation();
  const path = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
  const url = `${SITE_URL}${path}`;
  const image = `${SITE_URL}/og.png`;

  const blocks: Record<string, unknown>[] = [...jsonLd];

  if (crumbs && crumbs.length > 0) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [{ name: "LeTrend", to: "/" }, ...crumbs].map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: `${SITE_URL}${c.to === "/" ? "" : c.to}`,
      })),
    });
  }

  if (faq && faq.length > 0) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return (
    <Helmet>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="LeTrend" />
      <meta property="og:locale" content="sv_SE" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={image} />
      {blocks.map((b, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(b)}
        </script>
      ))}
    </Helmet>
  );
};

export default Seo;
