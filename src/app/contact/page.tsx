import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import { buildBreadcrumbSchema } from "@/lib/breadcrumb-schema";

// The contact form reads ?item= per-request — without this, Next freezes
// the Suspense fallback into a static build-time render and visitors (and
// crawlers) get "Loading contact form..." instead of the real page.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get a custom manufacturing quote from Fasam International. Reach our Sialkot, Pakistan factory directly by email, WhatsApp, or our contact form.",
  alternates: {
    canonical: "https://fasam-international.vercel.app/contact",
  },
  openGraph: {
    title: "Contact Fasam International | Request a Custom Manufacturing Quote",
    description:
      "Reach our Sialkot, Pakistan factory directly by email, WhatsApp, or our contact form.",
    url: "https://fasam-international.vercel.app/contact",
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
    title: "Contact Fasam International | Request a Custom Manufacturing Quote",
    description:
      "Reach our Sialkot, Pakistan factory directly by email, WhatsApp, or our contact form.",
    images: ["/icon.png"],
  },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", url: "https://fasam-international.vercel.app" },
  { name: "Contact Us", url: "https://fasam-international.vercel.app/contact" },
]);

export default function ContactPage() {
  return (
    <div className="pt-8 pb-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContactSection headingLevel="h1" readItemFromUrl />
    </div>
  );
}
