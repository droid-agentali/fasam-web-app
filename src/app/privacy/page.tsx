import type { Metadata } from "next";
import { buildBreadcrumbSchema } from "@/lib/breadcrumb-schema";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Fasam International collects, uses, and protects the information you share with us, including data submitted through our contact and quote request forms.",
  alternates: {
    canonical: "https://fasam-international.vercel.app/privacy",
  },
  openGraph: {
    title: "Privacy Policy | Fasam International",
    description:
      "How Fasam International collects, uses, and protects the information you share with us.",
    url: "https://fasam-international.vercel.app/privacy",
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
    title: "Privacy Policy | Fasam International",
    description:
      "How Fasam International collects, uses, and protects the information you share with us.",
    images: ["/icon.png"],
  },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", url: "https://fasam-international.vercel.app" },
  { name: "Privacy Policy", url: "https://fasam-international.vercel.app/privacy" },
]);

export default function PrivacyPolicy() {
  return (
    <main className="bg-[#111111] min-h-screen pb-20 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* Header Section */}
      <div className="border-b border-white/10 py-14 md:py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-black uppercase tracking-[0.22em] text-brand-navy">Legal information</span>
          <h1 className="mt-4 text-4xl md:text-6xl font-black text-white">
            Privacy Policy
          </h1>
          <p className="mt-5 text-gray-300 max-w-2xl text-lg">
            How Fasam International handles and protects your data.
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 prose prose-slate">
        <section className="mb-6 rounded-2xl border border-white/10 bg-[#343c46] p-6 md:p-8">
          <h2 className="text-2xl font-bold text-brand-dark mb-4">
            1. Information Collection
          </h2>
          <p className="text-brand-slate leading-relaxed">
            We collect information you provide directly to us, such as when you
            request a quote via our contact form. This may include your name,
            email address, and company details.
          </p>
        </section>

        <section className="mb-6 rounded-2xl border border-white/10 bg-[#343c46] p-6 md:p-8">
          <h2 className="text-2xl font-bold text-brand-dark mb-4">
            2. Use of Information
          </h2>
          <p className="text-brand-slate leading-relaxed">
            The information we collect is used solely to provide manufacturing
            services, process inquiries, and communicate regarding orders. We do
            not sell your data to third parties.
          </p>
        </section>

        <section className="mb-6 rounded-2xl border border-white/10 bg-[#343c46] p-6 md:p-8">
          <h2 className="text-2xl font-bold text-brand-dark mb-4">
            3. Data Security
          </h2>
          <p className="text-brand-slate leading-relaxed">
            As a global exporter, we take the security of your business
            information seriously and implement industry-standard measures to
            protect it.
          </p>
        </section>
      </div>
    </main>
  );
}
