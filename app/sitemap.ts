import type { MetadataRoute } from "next";
import { stories } from "@/lib/mock-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://corrio.example";
  const publicRoutes = [
    "",
    "/how-it-works",
    "/pricing",
    "/availability",
    "/print-resources",
    "/stories",
    "/faq",
    "/support",
    "/signin",
    "/signup"
  ];

  return [
    ...publicRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date("2026-04-26")
    })),
    ...stories.map((story) => ({
      url: `${base}/stories/${story.slug}`,
      lastModified: new Date(story.updatedAt)
    }))
  ];
}
