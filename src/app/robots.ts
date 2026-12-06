import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // /_next/ is NOT blocked: Google needs its CSS/JS to render pages.
        disallow: ["/api/", "/cms"],
      },
    ],
    sitemap: "https://draftstudio.mx/sitemap.xml",
    host:    "https://draftstudio.mx",
  };
}
