import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/collection", "/factory", "/cason", "/oem", "/contact"];
  const now = new Date();
  return routes.map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "/" || route === "/collection" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
