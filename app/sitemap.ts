import type { MetadataRoute } from "next";

import { SITE } from "@/constants/site";
import { PROGRAMS } from "@/constants/programs";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/programs",
    "/locations",
    "/gallery",
    "/faq",
    "/contact",
    "/privacy-policy",
    "/terms-conditions",
    "/cookie-policy",
  ].map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  const programRoutes = PROGRAMS.map((program) => ({
    url: `${SITE.url}/programs/${program.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...programRoutes];
}
