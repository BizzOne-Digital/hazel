import type { MetadataRoute } from "next";
import { seoDefaults } from "@/data/config";

const routes = [
  "/",
  "/home",
  "/about",
  "/services",
  "/testimonials",
  "/donate",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = seoDefaults.canonicalBase;
  const now = new Date();

  return routes.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "/home" || path === "/" ? "weekly" : "monthly",
    priority: path === "/home" || path === "/" ? 1 : 0.8,
  }));
}
