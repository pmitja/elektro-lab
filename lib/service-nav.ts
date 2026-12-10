import {
  Cable,
  Car,
  Factory,
  Gauge,
  Home,
  Lightbulb,
  PanelsTopLeft,
  Plug,
  RefreshCw,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";

// Light list for navigation (client bundle). Full page content lives in lib/services.ts,
// whose slugs are typed against this list, so the two cannot drift apart.
export const SERVICE_NAV = [
  { slug: "elektroinstalacije", label: "Elektroinštalacije", Icon: Cable },
  { slug: "hisne-instalacije", label: "Hišne inštalacije", Icon: Home },
  { slug: "industrijske-instalacije", label: "Industrijske inštalacije", Icon: Factory },
  { slug: "polnilnice", label: "Električne polnilnice", Icon: Car },
  { slug: "prenova-elektroinstalacij", label: "Prenova elektroinštalacij", Icon: RefreshCw },
  { slug: "elektro-omarice", label: "Električne omarice", Icon: PanelsTopLeft },
  { slug: "meritve", label: "Meritve elektroinštalacij", Icon: Gauge },
  { slug: "razsvetljava", label: "Razsvetljava", Icon: Lightbulb },
  { slug: "pametne-instalacije", label: "Pametne inštalacije", Icon: Smartphone },
  { slug: "vticnice-stikala-varovalke", label: "Vtičnice, stikala in varovalke", Icon: Plug },
  { slug: "elektro-vzdrzevanje", label: "Elektro vzdrževanje", Icon: Wrench },
] as const satisfies readonly { slug: string; label: string; Icon: LucideIcon }[];

export type ServiceSlug = (typeof SERVICE_NAV)[number]["slug"];

export const serviceHref = (slug: string) => `/storitve/${slug}`;
