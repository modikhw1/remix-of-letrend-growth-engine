import { platform } from "./content/platform";
import { comparePages } from "./content/compare";
import { industryPages } from "./content/industries";

/** Sidor som förrenderas och hamnar i sitemap.xml. Prioritet styr bara sitemap. */
export const prerenderRoutes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/sa-funkar-det", priority: 0.9 },
  { path: "/varldsmotorn", priority: 0.9 },
  { path: "/priser", priority: 0.9 },
  { path: "/plattformen", priority: 0.8 },
  ...platform.features.map((f) => ({ path: `/plattformen/${f.slug}`, priority: 0.6 })),
  ...industryPages.map((p) => ({ path: `/for/${p.slug}`, priority: 0.8 })),
  ...comparePages.map((p) => ({ path: `/jamfor/${p.slug}`, priority: 0.7 })),
  { path: "/originalitet", priority: 0.7 },
  { path: "/labbet", priority: 0.7 },
  { path: "/exempel", priority: 0.7 },
  { path: "/om-oss", priority: 0.5 },
  { path: "/fragor", priority: 0.6 },
  { path: "/kom-igang", priority: 0.8 },
];
