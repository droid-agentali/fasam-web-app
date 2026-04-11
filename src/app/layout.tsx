import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.helanza.com"),
  title: "Helanza Ind. | Custom Apparel Manufacturing",
  description:
    "Your direct OEM/ODM factory partner in Sialkot, Pakistan. We specialize in custom tracksuits, sports uniforms, and premium fitness wear.",

  // --- GOOGLE VERIFICATION ADDED HERE ---
  verification: {
    google: "DOdvTq_nPaxp3HgfOmLET1ItYx0ob1cpwlWaB7GIDv0",
  },
  // ---------------------------------------

  openGraph: {
    title: "Helanza Ind. | Custom Apparel Manufacturing",
    description:
      "Direct OEM/ODM factory in Sialkot, Pakistan. High-quality custom activewear and uniforms.",
    url: "https://www.helanza.com",
    siteName: "Helanza Ind.",
    images: [
      {
        url: "/images/social-preview.png",
        width: 1200,
        height: 630,
        alt: "Helanza Ind. Manufacturing",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
