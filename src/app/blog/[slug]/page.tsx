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

  const url = `https://fasam-international.vercel.app/blog/${post.slug}`;
  const seoTitle = post.metaTitle ?? post.title;
  const shareImage = post.image || "/icon.png";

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
      siteName: "Fasam International",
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

  const url = `https://fasam-international.vercel.app/blog/${post.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    url,
    image: `https://fasam-international.vercel.app${post.image || "/icon.png"}`,
    author: {
      "@type": "Person",
      name: post.author,
      jobTitle: post.authorTitle,
      url: "https://fasam-international.vercel.app/about",
    },
    publisher: {
      "@type": "Organization",
      name: "Fasam International",
      logo: {
        "@type": "ImageObject",
        url: "https://fasam-international.vercel.app/icon.png",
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
    { name: "Home", url: "https://fasam-international.vercel.app" },
    { name: "Blog", url: "https://fasam-international.vercel.app/blog" },
    { name: post.title, url },
  ]);

  return (
    <main className="w-full py-10 sm:py-14 min-h-screen bg-black text-white">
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
        <nav className="flex items-center gap-2 text-sm font-semibold text-gray-300 mb-8 overflow-x-auto pb-2">
          <Link href="/" className="hover:text-brand-navy transition-colors shrink-0">
            Home
          </Link>
          <span className="text-gray-300">/</span>
          <Link href="/blog" className="hover:text-brand-navy transition-colors shrink-0">
            Blog
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-white truncate max-w-[280px] sm:max-w-md">
            {post.title}
          </span>
        </nav>

        {/* Compelling Intro Headline Section */}
        <div className="max-w-5xl mx-auto mb-14 bg-[#343C46] p-6 sm:p-10 md:p-12 rounded-[32px] border border-white/10 flex flex-col items-start">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-white text-xs font-black tracking-widest uppercase mb-4">
            {post.category}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.15] mb-4">
            {post.title}
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6 font-medium">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-300 font-semibold mb-6 pb-6 border-b border-white/10 w-full">
            <span className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold text-xs">
                S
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
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-black text-black hover:bg-brand-navy hover:text-white transition-colors"
          >
            Get a Custom Quote →
          </Link>
        </div>

        {/* Detailed Article Body (Matching Alternating Sections of Wireframe) */}
        <div className="max-w-4xl mx-auto">
          <BlogPostBody content={post.content} />
        </div>

        {/* Testimonials or Case Studies Section (Matching Middle Row of Wireframe) */}
        <section className="my-20 pt-16 border-t border-white/10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-black tracking-[0.2em] text-white uppercase mb-2 block">
              CLIENT TESTIMONIALS & REVIEWS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Trusted by Emerging Brands & Teams
            </h2>
            <p className="text-gray-300 text-base sm:text-lg">
              Here is what apparel brands, gym owners, and team coaches say about manufacturing their collections with Fasam International
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#4B5460] rounded-2xl p-6 sm:p-8 border-2 border-brand-navy shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold text-sm shrink-0">
                    JD
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm sm:text-base">Jonah Davis</h3>
                    <p className="text-xs text-gray-300">Apex Athletics • Founder</p>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed italic">
                  &ldquo;Working with Fasam International has been a game-changer for our business. Their team is incredibly knowledgeable and responsive, and they transformed our activewear line with low MOQs and exceptional stitching quality.&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center text-brand-navy text-xs gap-1 font-bold">
                ★★★★★ <span className="text-gray-300 ml-1 font-normal">5.0 Verified Order</span>
              </div>
            </div>

            <div className="bg-[#4B5460] rounded-2xl p-6 sm:p-8 border-2 border-brand-navy shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold text-sm shrink-0">
                    MV
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm sm:text-base">Marcus Vance</h3>
                    <p className="text-xs text-gray-300">Vanguard Sportswear • Sourcing Director</p>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed italic">
                  &ldquo;Their tech pack assistance and fast 7-day sampling turned our initial mockups into production-ready team uniforms in record time. We couldn&apos;t be happier with the bulk quality and export delivery.&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center text-brand-navy text-xs gap-1 font-bold">
                ★★★★★ <span className="text-gray-300 ml-1 font-normal">5.0 Verified Order</span>
              </div>
            </div>

            <div className="bg-[#4B5460] rounded-2xl p-6 sm:p-8 border-2 border-brand-navy shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold text-sm shrink-0">
                    SJ
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm sm:text-base">Sarah Jenkins</h3>
                    <p className="text-xs text-gray-300">Aura Activewear • Product Lead</p>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed italic">
                  &ldquo;Direct factory communication with Sami made all the difference. No middleman margins, transparent pricing, and 100% on-time delivery across our entire private label tracksuit line.&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center text-brand-navy text-xs gap-1 font-bold">
                ★★★★★ <span className="text-gray-300 ml-1 font-normal">5.0 Verified Order</span>
              </div>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
