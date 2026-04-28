import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.helanza.com"),

  // ── TITLE & DESCRIPTION ──────────────────────────────────────────────────
  // Targets high-value B2B keywords like "Custom Apparel Manufacturer Pakistan" [cite: 13, 31]
  title: {
    default:
      "Custom Apparel Manufacturer Pakistan | OEM Sportswear Factory | Helanza Ind.",
    template: "%s | Helanza Ind. — Sialkot Apparel Manufacturer",
  },
  description:
    "Helanza Ind. is a direct OEM/ODM apparel factory in Sialkot, Pakistan. We manufacture custom tracksuits, jackets, uniforms, activewear & sportswear for global brands. Low MOQ. Free quote.",

  // ── KEYWORDS ─────────────────────────────────────────────────────────────
  // Targeted keywords for procurement managers and brand owners [cite: 11, 13]
  keywords: [
    "custom apparel manufacturer Pakistan",
    "OEM sportswear manufacturer Sialkot",
    "private label activewear manufacturer",
    "wholesale tracksuit manufacturer Pakistan",
    "custom jacket manufacturer Pakistan",
    "bulk uniform manufacturer Pakistan",
    "OEM ODM apparel factory Sialkot",
    "sportswear manufacturer export Pakistan",
    "custom fitness wear manufacturer",
    "Helanza Ind.",
    "Helanza Industry",
    "Helanza Apparel",
    "Helanza Sportswear",
    "Helanza Pakistan",
    "Helanza Sialkot",
    "Helanza Custom Apparel",
    "Helanza sports",
  ],

  // ── GOOGLE VERIFICATION ──────────────────────────────────────────────────
  verification: {
    google: "DOdvTq_nPaxp3HgfOmLET1ItYx0ob1cpwlWaB7GIDv0",
  },

  // ── OPEN GRAPH ───────────────────────────────────────────────────────────
  openGraph: {
    title:
      "Custom Apparel Manufacturer Pakistan | OEM Sportswear Factory | Helanza Ind.",
    description:
      "Direct OEM/ODM apparel factory in Sialkot, Pakistan. Custom tracksuits, jackets, uniforms & activewear for global brands. Low MOQ. Get a free quote.",
    url: "https://www.helanza.com",
    siteName: "Helanza Ind.",
    images: [
      {
        url: "/images/social-preview.png",
        width: 1200,
        height: 630,
        alt: "Helanza Ind. — Custom Apparel Manufacturer Sialkot Pakistan",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  // ── TWITTER CARD ─────────────────────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    title: "Custom Apparel Manufacturer Pakistan | Helanza Ind.",
    description:
      "Direct OEM/ODM factory in Sialkot, Pakistan. Custom tracksuits, jackets, uniforms & activewear. Low MOQ. Free quote.",
    images: ["/images/social-preview.png"],
  },

  // ── CANONICAL ────────────────────────────────────────────────────────────
  // Prevents duplicate content issues [cite: 64]
  alternates: {
    canonical: "https://www.helanza.com",
  },

  // ── ROBOTS ───────────────────────────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* ── ORGANIZATION & LOCAL BUSINESS SCHEMA (JSON-LD) ──────────────── */}
        {/* Helps Google understand your business type, location, and expertise [cite: 33, 34, 35] */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["Organization", "LocalBusiness"],
              name: "Helanza Ind.",
              url: "https://www.helanza.com",
              logo: "https://www.helanza.com/icon.png",
              description:
                "Helanza Ind. is a direct OEM/ODM custom apparel and sportswear manufacturer based in Sialkot, Pakistan. We produce tracksuits, jackets, uniforms, activewear, and women's wear for global brands.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Abdullah Street, Mohalla Fateh Garh",
                addressLocality: "Sialkot",
                addressRegion: "Punjab",
                postalCode: "51310",
                addressCountry: "PK",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 32.47817543758891,
                longitude: 74.51791973971179,
              },
              contactPoint: {
                "@type": "ContactPoint",
                email: "info@helanza.com",
                telephone: "+92-346-6818926",
                contactType: "sales",
                availableLanguage: "English",
              },
              sameAs: [
                "https://www.linkedin.com/company/helanza-industry/",
                "https://www.instagram.com/helanza_ind/",
                "https://www.instagram.com/helanza_sports/",
                "https://www.facebook.com/profile.php?id=61582720753301",
                "https://x.com/HelanzaInd",
              ],
              knowsAbout: [
                "Custom Apparel Manufacturing",
                "OEM Sportswear",
                "Private Label Activewear",
                "Tracksuit Manufacturing",
                "Jacket Manufacturing",
                "Sports Uniforms",
                "Apparel Export Pakistan",
              ],
            }),
          }}
        />
      </head>
      <body className={inter.className} suppressHydrationWarning={true}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
