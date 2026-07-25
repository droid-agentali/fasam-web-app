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
    "Get a custom manufacturing quote from Helanza Ind. Reach our Sialkot, Pakistan factory directly by email, WhatsApp, or our contact form.",
  alternates: {
    canonical: "https://www.helanza.com/contact",
  },
  openGraph: {
    title: "Contact Helanza Ind. | Request a Custom Manufacturing Quote",
    description:
      "Reach our Sialkot, Pakistan factory directly by email, WhatsApp, or our contact form.",
    url: "https://www.helanza.com/contact",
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
    title: "Contact Helanza Ind. | Request a Custom Manufacturing Quote",
    description:
      "Reach our Sialkot, Pakistan factory directly by email, WhatsApp, or our contact form.",
    images: ["/images/social-preview.png"],
  },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", url: "https://www.helanza.com" },
  { name: "Contact Us", url: "https://www.helanza.com/contact" },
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
