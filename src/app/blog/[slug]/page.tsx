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
  const shareImage = post.image || "/images/social-preview.png";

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
          url: shareImage,
          width: 1200,
          height: 630,
          alt: post.title,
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
      images: [shareImage],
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
    image: `https://www.helanza.com${post.image || "/images/social-preview.png"}`,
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

      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs Navigation */}
        <nav className="flex items-center gap-2 text-sm font-semibold text-brand-slate mb-8 overflow-x-auto pb-2">
          <Link href="/" className="hover:text-brand-navy transition-colors shrink-0">
            Home
          </Link>
          <span className="text-gray-300">/</span>
          <Link href="/blog" className="hover:text-brand-navy transition-colors shrink-0">
            Blog
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-brand-dark truncate max-w-[280px] sm:max-w-md">
            {post.title}
          </span>
        </nav>

        {/* Compelling Intro Headline Section */}
        <div className="max-w-4xl mx-auto mb-16 bg-slate-50/80 p-6 sm:p-10 rounded-3xl border border-slate-100/90 shadow-xs flex flex-col items-start">
          <span className="inline-block px-3.5 py-1 rounded-full bg-brand-navy/10 text-brand-navy text-xs font-black tracking-widest uppercase mb-4">
            {post.category}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-[1.15] mb-4">
            {post.title}
          </h1>
          <p className="text-brand-slate text-base sm:text-lg leading-relaxed mb-6 font-medium">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-brand-slate font-semibold mb-6 pb-6 border-b border-slate-200/80 w-full">
            <span className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold text-xs">
                AH
              </span>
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

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-dark text-white font-extrabold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-lg transition-all hover:scale-105"
          >
            Get a Custom Quote →
          </Link>
        </div>

        {/* Detailed Article Body (Matching Alternating Sections of Wireframe) */}
        <div className="max-w-4xl mx-auto">
          <BlogPostBody content={post.content} />
        </div>

        {/* Testimonials or Case Studies Section (Matching Middle Row of Wireframe) */}
        <section className="my-20 pt-16 border-t border-gray-200">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-black tracking-[0.2em] text-brand-navy uppercase mb-2 block">
              CLIENT TESTIMONIALS & REVIEWS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark mb-4">
              Trusted by Emerging Brands & Teams
            </h2>
            <p className="text-brand-slate text-base sm:text-lg">
              Here is what apparel brands, gym owners, and team coaches say about manufacturing their collections with Helanza Ind.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm shrink-0">
                    JD
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-dark text-sm sm:text-base">Jonah Davis</h3>
                    <p className="text-xs text-brand-slate">Apex Athletics • Founder</p>
                  </div>
                </div>
                <p className="text-brand-slate text-sm leading-relaxed italic">
                  &ldquo;Working with Helanza Ind. has been a game-changer for our business. Their team is incredibly knowledgeable and responsive, and they transformed our activewear line with low MOQs and exceptional stitching quality.&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center text-amber-400 text-xs gap-1 font-bold">
                ★★★★★ <span className="text-brand-slate ml-1 font-normal">5.0 Verified Order</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm shrink-0">
                    MV
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-dark text-sm sm:text-base">Marcus Vance</h3>
                    <p className="text-xs text-brand-slate">Vanguard Sportswear • Sourcing Director</p>
                  </div>
                </div>
                <p className="text-brand-slate text-sm leading-relaxed italic">
                  &ldquo;Their tech pack assistance and fast 7-day sampling turned our initial mockups into production-ready team uniforms in record time. We couldn't be happier with the bulk quality and export delivery.&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center text-amber-400 text-xs gap-1 font-bold">
                ★★★★★ <span className="text-brand-slate ml-1 font-normal">5.0 Verified Order</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm shrink-0">
                    SJ
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-dark text-sm sm:text-base">Sarah Jenkins</h3>
                    <p className="text-xs text-brand-slate">Aura Activewear • Product Lead</p>
                  </div>
                </div>
                <p className="text-brand-slate text-sm leading-relaxed italic">
                  &ldquo;Direct factory communication with Ali Hassan made all the difference. No middleman margins, transparent pricing, and 100% on-time delivery across our entire private label tracksuit line.&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center text-amber-400 text-xs gap-1 font-bold">
                ★★★★★ <span className="text-brand-slate ml-1 font-normal">5.0 Verified Order</span>
              </div>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
