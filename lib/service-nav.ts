// Light list for navigation (client bundle). Full page content lives in lib/services.ts,
// whose slugs are typed against this list, so the two cannot drift apart.
export const SERVICE_NAV = [
  { slug: "elektroinstalacije", label: "Elektroinštalacije" },
  { slug: "hisne-instalacije", label: "Hišne inštalacije" },
  { slug: "industrijske-instalacije", label: "Industrijske inštalacije" },
  { slug: "polnilnice", label: "Električne polnilnice" },
  { slug: "prenova-elektroinstalacij", label: "Prenova elektroinštalacij" },
  { slug: "elektro-omarice", label: "Električne omarice" },
  { slug: "meritve", label: "Meritve elektroinštalacij" },
  { slug: "razsvetljava", label: "Razsvetljava" },
  { slug: "pametne-instalacije", label: "Pametne inštalacije" },
  { slug: "vticnice-stikala-varovalke", label: "Vtičnice, stikala in varovalke" },
  { slug: "elektro-vzdrzevanje", label: "Elektro vzdrževanje" },
] as const;

export type ServiceSlug = (typeof SERVICE_NAV)[number]["slug"];

export const serviceHref = (slug: string) => `/storitve/${slug}`;
