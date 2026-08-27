import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import products from "@/data/products.json";
import {
  slugifyProduct,
  findProductBySlug,
  getMainCategoryForProduct,
  CATEGORY_DESCRIPTIONS,
  type Product,
} from "@/lib/product-catalog";
import { buildBreadcrumbSchema } from "@/lib/breadcrumb-schema";

const allProducts = products as Product[];

export function generateStaticParams() {
  return allProducts.map((product) => ({ slug: slugifyProduct(product) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = findProductBySlug(allProducts, slug);
  if (!product) return {};

  const url = `https://www.helanza.com/products/${slug}`;
  const title = `${product.name} - ${product["item-code"]}`;
  const description = `Custom ${product.name} manufacturing from Helanza Ind. - direct OEM/ODM factory in Sialkot, Pakistan. Your fabric, colors, and branding. Style ${product["item-code"]}.`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | Helanza Ind.`,
      description,
      url,
      siteName: "Helanza Ind.",
      images: [
        {
          url: product.image,
          width: 1200,
          height: 1500,
          alt: `Custom ${product.name} - Style ${product["item-code"]}`,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Helanza Ind.`,
      description,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = findProductBySlug(allProducts, slug);

  if (!product) {
    notFound();
  }

  const url = `https://www.helanza.com/products/${slug}`;
  const mainCategory = getMainCategoryForProduct(product.category, product["item-code"]);
  const categoryDescription = CATEGORY_DESCRIPTIONS[mainCategory];

  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Typed as a Service, not a Product: these are made-to-order manufacturing
  // runs with no fixed retail price, not stocked items with a checkout price
  // — so schema.org's Product type (and Google's offers/review/aggregateRating
  // requirement for it) doesn't accurately describe what's being offered.
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: `Custom ${product.name} Manufacturing`,
    name: `${product.name} - ${product["item-code"]}`,
    description: `Custom ${product.name} manufacturing from Helanza Ind., style ${product["item-code"]}. Made to order with your choice of fabric, colors, and branding.`,
    category: product.category,
    image: `https://www.helanza.com${product.image}`,
    url,
    areaServed: "Worldwide",
    provider: {
      "@type": "Organization",
      name: "Helanza Ind.",
      url: "https://www.helanza.com",
    },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: "https://www.helanza.com" },
    { name: "Product Catalog", url: "https://www.helanza.com/products" },
    {
      name: mainCategory,
      url: `https://www.helanza.com/products?category=${encodeURIComponent(mainCategory)}`,
    },
    { name: `${product.name} - ${product["item-code"]}`, url },
  ]);

  return (
    <main className="w-full py-12 sm:py-16 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="text-sm text-brand-slate mb-8 flex flex-wrap items-center gap-1.5">
          <Link href="/" className="hover:text-brand-navy transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/products"
            className="hover:text-brand-navy transition-colors"
          >
            Products
          </Link>
          <span>/</span>
          <span className="text-brand-dark font-semibold">
            {product.category}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="relative aspect-[4/5] w-full bg-[#f8fafc] rounded-2xl overflow-hidden border border-gray-100" data-protected-image="true">
            <Image
              src={product.image}
              alt={`Custom ${product.name} - Style ${product["item-code"]}`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              loading="eager"
              draggable={false}
              className="object-contain p-10 select-none pointer-events-none"
            />
            <div className="absolute inset-0 z-10 bg-transparent select-none pointer-events-auto" />
            <div className="absolute inset-0 z-15 pointer-events-none select-none flex items-center justify-center overflow-hidden opacity-25">
              <span className="text-xs font-black tracking-[0.35em] text-slate-500 rotate-[-25deg] uppercase whitespace-nowrap">
                Helanza Ind. • OEM Factory Direct
              </span>
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-xs font-black tracking-[0.2em] text-brand-navy uppercase mb-3">
              {product.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-dark mb-3">
              {product.name}
            </h1>
            <span className="inline-block w-fit text-sm font-mono text-brand-navy bg-blue-50 px-3 py-1.5 rounded-md border border-blue-100 mb-6">
              Style: {product["item-code"]}
            </span>

            <p className="text-brand-slate leading-relaxed mb-6">
              This item is manufactured to order at our direct OEM/ODM factory
              in Sialkot, Pakistan - your choice of fabric, colors, sizing, and
              branding (woven labels, heat-press logos, custom packaging).
              MOQs for new private label collections typically start at
              15-30 pieces per design.
            </p>

            {categoryDescription && (
              <p className="text-brand-slate text-lg leading-relaxed mb-8">
                {categoryDescription}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link
                href={`/contact?item=${product["item-code"]}`}
                className="inline-block text-center bg-brand-navy hover:bg-brand-dark text-white font-extrabold px-8 py-4 rounded-xl shadow-lg transition-all"
              >
                Request a Quote for This Item
              </Link>
              <Link
                href="/products"
                className="inline-block text-center bg-white border-2 border-brand-navy text-brand-navy font-bold px-8 py-4 rounded-xl hover:bg-brand-navy hover:text-white transition-all"
              >
                Back to Catalog
              </Link>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-20 pt-12 border-t border-gray-200">
            <h2 className="text-2xl font-bold text-brand-dark mb-8">
              More {product.category}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {relatedProducts.map((related) => (
                <Link
                  key={related.id}
                  href={`/products/${slugifyProduct(related)}`}
                  className="group bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="relative aspect-[4/5] w-full bg-[#f8fafc]" data-protected-image="true">
                    <Image
                      src={related.image}
                      alt={`Custom ${related.name} - Style ${related["item-code"]}`}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      draggable={false}
                      className="object-contain p-4 group-hover:scale-105 transition-transform duration-500 select-none pointer-events-none"
                    />
                    <div className="absolute inset-0 z-10 bg-transparent select-none pointer-events-auto" />
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-bold text-brand-dark line-clamp-1 group-hover:text-brand-navy transition-colors">
                      {related.name}
                    </p>
                    <p className="text-xs text-brand-slate font-mono">
                      {related["item-code"]}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
