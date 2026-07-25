import type { Metadata } from "next";
import { buildBreadcrumbSchema } from "@/lib/breadcrumb-schema";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The rules and guidelines for placing custom manufacturing orders with Helanza Ind., covering MOQs, export/shipping terms, and custom design rights.",
  alternates: {
    canonical: "https://www.helanza.com/terms",
  },
  openGraph: {
    title: "Terms & Conditions | Helanza Ind.",
    description:
      "The rules and guidelines for placing custom manufacturing orders with Helanza Ind.",
    url: "https://www.helanza.com/terms",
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
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | Helanza Ind.",
    description:
      "The rules and guidelines for placing custom manufacturing orders with Helanza Ind.",
    images: ["/images/social-preview.png"],
  },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", url: "https://www.helanza.com" },
  { name: "Terms & Conditions", url: "https://www.helanza.com/terms" },
]);

export default function TermsAndConditions() {
  return (
    <main className="bg-white min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* Header Section */}
      <div className="bg-[#0F172A] py-20 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
          Terms & Conditions
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Rules and guidelines for working with Helanza Ind.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-6 mt-16">
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-brand-dark mb-4">
            1. Manufacturing & Orders
          </h2>
          <p className="text-brand-slate leading-relaxed">
            All custom manufacturing orders are subject to a minimum order
            quantity (MOQ) as discussed during the quoting process. Production
            begins only after deposit verification.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-brand-dark mb-4">
            2. Export & Shipping
          </h2>
          <p className="text-brand-slate leading-relaxed">
            Helanza Ind. ships from Sialkot, Pakistan. Shipping terms (FOB, CIF,
            etc.) will be explicitly stated on your proforma invoice.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-brand-dark mb-4">
            3. Custom Designs
          </h2>
          <p className="text-brand-slate leading-relaxed">
            When providing designs for OEM production, the client warrants they
            own the rights to all logos and artwork provided.
          </p>
        </section>
      </div>
    </main>
  );
}
