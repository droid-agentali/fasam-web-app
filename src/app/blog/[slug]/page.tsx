import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts, getBlogPost, type BlogContentBlock } from "@/data/blog-posts";
import BlogPostBody from "@/components/BlogPostBody";
import { buildBreadcrumbSchema } from "@/lib/breadcrumb-schema";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const url = `https://www.helanza.com/blog/${post.slug}`;
  const seoTitle = post.metaTitle ?? post.title;

  return {
    title: seoTitle,
    description: post.metaDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: seoTitle,
      description: post.metaDescription,
      url,
      siteName: "Helanza Ind.",
      images: [
        {
          url: "/images/social-preview.png",
          width: 1200,
          height: 630,
          alt: "Helanza Ind. - Custom Apparel Manufacturer Sialkot Pakistan",
        },
      ],
      locale: "en_US",
      type: "article",
      publishedTime: post.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: post.metaDescription,
      images: ["/images/social-preview.png"],
    },
  };
}

function extractFaqItems(content: BlogContentBlock[]) {
  return content
    .filter((block): block is Extract<BlogContentBlock, { type: "faq" }> => block.type === "faq")
    .flatMap((block) => block.items);
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const url = `https://www.helanza.com/blog/${post.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    url,
    image: `https://www.helanza.com/images/social-preview.png`,
    author: {
      "@type": "Person",
      name: post.author,
      jobTitle: post.authorTitle,
      url: "https://www.helanza.com/about",
    },
    publisher: {
      "@type": "Organization",
      name: "Helanza Ind.",
      logo: {
        "@type": "ImageObject",
        url: "https://www.helanza.com/icon.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".speakable-summary"],
    },
  };

  const faqItems = extractFaqItems(post.content);
  const faqSchema =
    faqItems.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.a,
            },
          })),
        }
      : null;

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: "https://www.helanza.com" },
    { name: "Blog", url: "https://www.helanza.com/blog" },
    { name: post.title, url },
  ]);

  return (
    <main className="w-full py-16 sm:py-20 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="text-sm font-bold text-brand-navy hover:underline"
        >
          ← Back to Blog
        </Link>

        <div className="mt-6 mb-10">
          <span className="text-xs font-black tracking-[0.2em] text-brand-navy uppercase">
            {post.category}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-dark mt-4 mb-4">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-brand-slate font-semibold">
            <span>
              By{" "}
              <Link href="/about" className="text-brand-navy hover:underline">
                {post.author}
              </Link>
              , {post.authorTitle}
            </span>
            <span>·</span>
            <span>
              {new Date(post.publishedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                timeZone: "UTC",
              })}
            </span>
            <span>·</span>
            <span>{post.readingTime}</span>
          </div>
        </div>

        <BlogPostBody content={post.content} />

        <div className="mt-16 pt-10 border-t border-gray-200 text-center">
          <p className="text-brand-slate text-lg mb-6">
            Ready to talk about your own custom manufacturing order?
          </p>
          <Link
            href="/contact"
            className="inline-block bg-brand-navy hover:bg-brand-dark text-white font-extrabold text-base px-8 py-4 rounded-xl shadow-lg transition-all"
          >
            Get a Custom Quote
          </Link>
        </div>
      </article>
    </main>
  );
}
