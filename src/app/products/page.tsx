import { Suspense } from "react";
import type { Metadata } from "next";
import products from "@/data/products.json";
import ProductsClientWrapper from "@/components/ProductsClientWrapper";
import { buildBreadcrumbSchema } from "@/lib/breadcrumb-schema";
import { slugifyProduct } from "@/lib/product-catalog";

// The ?page= param must be resolved per-request, not frozen into a static
// build-time render — otherwise every visit (including crawlers) gets the
// Suspense fallback instead of the actual catalog for every page.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Product Catalog",
  description:
    "Browse Fasam International's custom apparel catalog: tracksuits, jackets, team uniforms, activewear, and more. OEM/ODM manufacturing from our Sialkot, Pakistan factory.",
  alternates: {
    canonical: "https://fasam-international.vercel.app/products",
  },
  openGraph: {
    title: "Product Catalog | Fasam International Custom Apparel Manufacturing",
    description:
      "Browse our custom apparel catalog: tracksuits, jackets, team uniforms, activewear, and more.",
    url: "https://fasam-international.vercel.app/products",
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
    title: "Product Catalog | Fasam International Custom Apparel Manufacturing",
    description:
      "Browse our custom apparel catalog: tracksuits, jackets, team uniforms, activewear, and more.",
    images: ["/icon.png"],
  },
};

// Items are typed as Service, not Product — see products/[slug]/page.tsx for why:
// these are made-to-order manufacturing runs with no fixed price, so the
// Product type's offers/review/aggregateRating requirement doesn't apply.
const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: products.map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      serviceType: `Custom ${product.name} Manufacturing`,
      name: `${product.name} - Style ${product["item-code"]}`,
      category: product.category,
      image: `https://fasam-international.vercel.app${product.image}`,
      url: `https://fasam-international.vercel.app/products/${slugifyProduct(product)}`,
    },
  })),
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", url: "https://fasam-international.vercel.app" },
  { name: "Product Catalog", url: "https://fasam-international.vercel.app/products" },
]);

// Bump this when the catalog's content actually changes (new products, copy, etc.).
const lastUpdated = "2026-07-28";

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Product Catalog | Fasam International",
  url: "https://fasam-international.vercel.app/products",
  dateModified: lastUpdated,
};

export default function ProductsPage() {
  return (
    <main className="w-full py-6 sm:py-10 min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      {/* Products are passed in from the server so the initial HTML
          includes the current page's items for crawlers. */}
      <Suspense
        fallback={
          <div className="text-center py-20 font-bold">Loading Catalog...</div>
        }
      >
        <ProductsClientWrapper initialProducts={products} lastUpdated={lastUpdated} />
      </Suspense>
    </main>
  );
}
