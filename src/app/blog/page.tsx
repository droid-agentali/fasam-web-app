import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/data/blog-posts";
import { buildBreadcrumbSchema } from "@/lib/breadcrumb-schema";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guides on sourcing custom apparel manufacturing: choosing a factory in Pakistan, understanding MOQs, OEM vs ODM, and more from Helanza Ind.",
  alternates: {
    canonical: "https://www.helanza.com/blog",
  },
  openGraph: {
    title: "Blog | Helanza Ind. Manufacturing Guides",
    description:
      "Guides on sourcing custom apparel manufacturing: choosing a factory in Pakistan, understanding MOQs, OEM vs ODM, and more.",
    url: "https://www.helanza.com/blog",
    siteName: "Helanza Ind.",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "Helanza Ind. - Custom Apparel Manufacturer Sialkot Pakistan",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Blog | Helanza Ind. Manufacturing Guides",
    description:
      "Guides on sourcing custom apparel manufacturing: choosing a factory in Pakistan, understanding MOQs, OEM vs ODM, and more.",
    images: ["/icon.png"],
  },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", url: "https://www.helanza.com" },
  { name: "Blog", url: "https://www.helanza.com/blog" },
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
    <main className="w-full py-16 sm:py-20 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-dark mb-4">
            Manufacturing Guides
          </h1>
          <p className="text-brand-slate text-lg max-w-2xl mx-auto">
            Practical guides on sourcing, MOQs, and manufacturing models for
            brands building custom apparel and sportswear.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedPosts.map((post, index) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              {post.image && (
                <div className="relative aspect-[16/9] w-full bg-slate-100 overflow-hidden border-b border-gray-100">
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
              <div className="p-6 sm:p-8 flex flex-col flex-grow">
                <span className="text-xs font-black tracking-[0.2em] text-brand-navy uppercase mb-3">
                  {post.category}
                </span>
                <h2 className="text-xl font-bold text-brand-dark mb-3 group-hover:text-brand-navy transition-colors">
                  {post.title}
                </h2>
                <p className="text-brand-slate leading-relaxed mb-6 flex-grow text-sm sm:text-base">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-brand-slate font-semibold pt-4 border-t border-gray-100 mt-auto">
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
