import type { Metadata } from "next";
import AboutContent from "@/components/AboutContent";
import { aboutFaqs } from "@/data/about-faqs";
import { manufacturingSteps } from "@/data/manufacturing-steps";
import { buildBreadcrumbSchema } from "@/lib/breadcrumb-schema";

export const metadata: Metadata = {
  title: "About Us | Direct Apparel Manufacturing Factory",
  description:
    "Fasam International is a direct OEM/ODM apparel factory in Sialkot, Pakistan, manufacturing custom sportswear, team uniforms, and private label clothing.",
  alternates: {
    canonical: "https://fasam-international.vercel.app/about",
  },
  openGraph: {
    title: "About Fasam International | OEM/ODM Apparel Factory in Sialkot, Pakistan",
    description:
      "Direct apparel manufacturing for brands worldwide. Explore our cut-and-sew production, quality control, and global logistics.",
    url: "https://fasam-international.vercel.app/about",
    siteName: "Fasam International",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "Fasam International - Direct Apparel Manufacturer Sialkot Pakistan",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "About Fasam International | OEM/ODM Apparel Factory in Sialkot, Pakistan",
    description:
      "Direct apparel manufacturing for brands worldwide. Explore our cut-and-sew production, quality control, and global logistics.",
    images: ["/icon.png"],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: aboutFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Fasam International Manufacturing Process",
  description:
    "How Fasam International manufactures custom apparel and sportswear, from pattern cutting to global shipping.",
  step: manufacturingSteps.map((step, index) => ({
    "@type": "HowToStep",
    position: index + 1,
    name: step.name,
    text: step.description,
    image: `https://fasam-international.vercel.app${step.image}`,
  })),
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", url: "https://fasam-international.vercel.app" },
  { name: "About Us", url: "https://fasam-international.vercel.app/about" },
]);

// Bump this when the About page's content actually changes.
const lastUpdated = "2026-07-28";

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Fasam International",
  url: "https://fasam-international.vercel.app/about",
  dateModified: lastUpdated,
  mainEntity: {
    "@type": ["Organization", "LocalBusiness"],
    name: "Fasam International",
    url: "https://fasam-international.vercel.app",
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <AboutContent lastUpdated={lastUpdated} />
    </>
  );
}
