import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/data/blog-posts";
import { buildBreadcrumbSchema } from "@/lib/breadcrumb-schema";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guides on sourcing custom apparel manufacturing: choosing a factory in Pakistan, understanding MOQs, OEM vs ODM, and more from Fasam International",
  alternates: {
    canonical: "https://fasam-international.vercel.app/blog",
  },
  openGraph: {
    title: "Blog | Fasam International Manufacturing Guides",
    description:
      "Guides on sourcing custom apparel manufacturing: choosing a factory in Pakistan, understanding MOQs, OEM vs ODM, and more.",
    url: "https://fasam-international.vercel.app/blog",
    siteName: "Fasam International",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "Fasam International - Custom Apparel Manufacturer Sialkot Pakistan",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Blog | Fasam International Manufacturing Guides",
    description:
      "Guides on sourcing custom apparel manufacturing: choosing a factory in Pakistan, understanding MOQs, OEM vs ODM, and more.",
    images: ["/icon.png"],
  },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", url: "https://fasam-international.vercel.app" },
  { name: "Blog", url: "https://fasam-international.vercel.app/blog" },
]);

function formatDate(isoDate: string) {
  return new Date(isoDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogIndexPage() {
  const sortedPosts = [...blogPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );

  return (
    <main className="w-full min-h-screen bg-black text-white pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <header className="border-b border-white/10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-black uppercase tracking-[0.22em] text-brand-navy">Factory knowledge</span>
          <h1 className="mt-4 max-w-3xl text-4xl sm:text-5xl md:text-6xl font-black text-white leading-none">
            Manufacturing Guides
          </h1>
          <p className="mt-6 text-gray-300 text-lg max-w-2xl">
            Practical guides on sourcing, MOQs, and manufacturing models for
            brands building custom apparel and sportswear.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sortedPosts.map((post, index) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col rounded-[28px] border border-white/10 bg-[#343C46] shadow-sm hover:-translate-y-1 hover:border-brand-navy transition-all duration-300 overflow-hidden"
            >
              {post.image && (
                <div className="relative aspect-[16/9] w-full bg-black overflow-hidden border-b border-white/10">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={index < 3}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-xs font-black tracking-[0.2em] text-white uppercase mb-3">
                  {post.category}
                </span>
                <h2 className="text-xl md:text-2xl font-black text-white mb-3 group-hover:text-brand-navy transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-300 leading-relaxed mb-6 flex-grow text-sm sm:text-base">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-300 font-semibold pt-4 border-t border-white/10 mt-auto">
                  <span>{formatDate(post.publishedAt)}</span>
                  <span>{post.readingTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
