import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/how-it-works",
          "/pricing",
          "/availability",
          "/print-resources",
          "/stories",
          "/faq",
          "/support",
          "/signin",
          "/signup"
        ],
        disallow: ["/portal", "/admin", "/insider-demo"]
      }
    ],
    sitemap: "https://corrio.example/sitemap.xml"
  };
}
