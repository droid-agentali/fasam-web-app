import type { Metadata } from "next";
import { buildBreadcrumbSchema } from "@/lib/breadcrumb-schema";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The rules and guidelines for placing custom manufacturing orders with Fasam International, covering MOQs, export/shipping terms, and custom design rights.",
  alternates: {
    canonical: "https://fasam-international.vercel.app/terms",
  },
  openGraph: {
    title: "Terms & Conditions | Fasam International",
    description:
      "The rules and guidelines for placing custom manufacturing orders with Fasam International",
    url: "https://fasam-international.vercel.app/terms",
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
    title: "Terms & Conditions | Fasam International",
    description:
      "The rules and guidelines for placing custom manufacturing orders with Fasam International",
    images: ["/icon.png"],
  },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", url: "https://fasam-international.vercel.app" },
  { name: "Terms & Conditions", url: "https://fasam-international.vercel.app/terms" },
]);

export default function TermsAndConditions() {
  return (
    <main className="bg-[#111111] min-h-screen pb-20 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* Header Section */}
      <div className="border-b border-white/10 py-14 md:py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-black uppercase tracking-[0.22em] text-brand-navy">Commercial terms</span>
          <h1 className="mt-4 text-4xl md:text-6xl font-black text-white">
            Terms & Conditions
          </h1>
          <p className="mt-5 text-gray-300 max-w-2xl text-lg">
            Rules and guidelines for working with Fasam International
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <section className="mb-6 rounded-2xl border border-white/10 bg-[#343c46] p-6 md:p-8">
          <h2 className="text-2xl font-bold text-brand-dark mb-4">
            1. Manufacturing & Orders
          </h2>
          <p className="text-brand-slate leading-relaxed">
            All custom manufacturing orders are subject to a minimum order
            quantity (MOQ) as discussed during the quoting process. Production
            begins only after deposit verification.
          </p>
        </section>

        <section className="mb-6 rounded-2xl border border-white/10 bg-[#343c46] p-6 md:p-8">
          <h2 className="text-2xl font-bold text-brand-dark mb-4">
            2. Export & Shipping
          </h2>
          <p className="text-brand-slate leading-relaxed">
            Fasam International ships from Sialkot, Pakistan. Shipping terms (FOB, CIF,
            etc.) will be explicitly stated on your proforma invoice.
          </p>
        </section>

        <section className="mb-6 rounded-2xl border border-white/10 bg-[#343c46] p-6 md:p-8">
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
