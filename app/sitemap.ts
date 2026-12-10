import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";
import { SERVICES, serviceHref } from "@/lib/services";

const siteUrl = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    ...SERVICES.map((s) => serviceHref(s.slug)),
    "/o-nas",
    "/kontakt",
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : route.startsWith("/storitve/") ? 0.8 : 0.7,
  }));
}
