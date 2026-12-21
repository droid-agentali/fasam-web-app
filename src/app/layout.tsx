import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ImageProtection from "@/components/ImageProtection";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://fasam-international.vercel.app"),

  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/icon.png",
    apple: "/icon.png",
  },

  // ── TITLE & DESCRIPTION ──────────────────────────────────────────────────
  title: {
    default: "Custom Apparel & Sportswear Manufacturer in Pakistan | Fasam",
    template: "%s | Fasam International",
  },
  description:
    "Custom apparel, sportswear, teamwear & private label manufacturer in Pakistan. Built for brands and teams with low MOQ and global delivery.",

  // ── KEYWORDS ─────────────────────────────────────────────────────────────
  keywords: [
    "Fasam International Alibaba Basic Plus account",
    "custom apparel manufacturer Pakistan",
    "OEM sportswear manufacturer Sialkot",
    "private label activewear manufacturer",
    "wholesale tracksuit manufacturer Pakistan",
    "custom jacket manufacturer Pakistan",
    "bulk uniform manufacturer Pakistan",
    "OEM ODM apparel factory Sialkot",
    "sportswear manufacturer export Pakistan",
    "custom fitness wear manufacturer",
    "Fasam International",
    "Fasam International",
    "Fasam Apparel",
    "Fasam Sportswear",
    "Fasam Pakistan",
    "Fasam Sialkot",
    "Fasam Custom Apparel",
    "Fasam sports",
  ],

  verification: {
    google: "DOdvTq_nPaxp3HgfOmLET1ItYx0ob1cpwlWaB7GIDv0",
  },

  openGraph: {
    title:
      "Custom Apparel & Sportswear Manufacturer in Pakistan | Fasam",
    description:
      "Custom apparel, sportswear, teamwear & private label manufacturer in Pakistan. Built for brands and teams with low MOQ and global delivery.",
    url: "https://fasam-international.vercel.app",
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
    title: "Custom Apparel & Sportswear Manufacturer in Pakistan | Fasam",
    description:
      "Custom apparel, sportswear, teamwear & private label manufacturer in Pakistan. Built for brands and teams with low MOQ and global delivery.",
    images: ["/icon.png"],
  },
  alternates: {
    canonical: "https://fasam-international.vercel.app",
  },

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
        {/* ── STRUCTURED DATA SCHEMA ─────────────────────────────────────── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["Organization", "LocalBusiness"],
              name: "Fasam International",
              url: "https://fasam-international.vercel.app",
              logo: "https://fasam-international.vercel.app/icon.png",
              description:
                "Fasam International is a direct sportswear and OEM/ODM custom apparel manufacturer based in Sialkot, Pakistan. We produce tracksuits, jackets, uniforms, activewear, and women's wear for global brands.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Taj Mazil, Bajwa Street, Shahab Pura",
                addressLocality: "Sialkot",
                addressRegion: "Punjab",
                postalCode: "51350",
                addressCountry: "PK",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 32.49063864680973,
                longitude: 74.52548794631943,
              },
              contactPoint: {
                "@type": "ContactPoint",
                email: "info@fasaminternational.com",
                telephone: "+923229899003",
                contactType: "sales",
                availableLanguage: "English",
              },
              sameAs: [
                "https://www.facebook.com/share/1KWkdD296Q/?mibextid=wwXIfr",
                "https://www.instagram.com/fasam_international_01?bqrl=ZWVuanE4emVvejQ0&utm_source=qr",
                "https://fasaminternational.m.trustpass.alibaba.com/?wx_navbar_transparent=true&wx_screen_direc=portrait&_aplus_page_enable=true&tracelog=sellerapp",
                "https://x.com/FasamInd",
              ],
              knowsAbout: [
                "Custom Apparel Manufacturing",
                "Custom Sports Apparel Manufacturing",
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
        <ImageProtection />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
