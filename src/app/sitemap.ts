import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  // Use your real domain here
  const baseUrl = "https://www.helanza.com";

  // Bump this when page content actually changes — a dynamic new Date()
  // here regenerates on every build/request and makes lastmod meaningless
  // to crawlers.
  const lastModified = new Date("2026-07-25");

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/products`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
