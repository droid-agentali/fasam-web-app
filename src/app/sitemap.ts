import { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog-posts";
import products from "@/data/products.json";
import { slugifyProduct, type Product } from "@/lib/product-catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  // Use your real domain here
  const baseUrl = "https://fasam-international.vercel.app";

  // Bump this when page content actually changes — a dynamic new Date()
  // here regenerates on every build/request and makes lastmod meaningless
  // to crawlers.
  const lastModified = new Date("2026-07-28");

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const productEntries: MetadataRoute.Sitemap = (products as Product[]).map(
    (product) => ({
      url: `${baseUrl}/products/${slugifyProduct(product)}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    }),
  );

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
    ...productEntries,
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    ...blogEntries,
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
