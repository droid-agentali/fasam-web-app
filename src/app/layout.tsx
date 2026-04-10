import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar"; // Adjust this import if yours is different!
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

// --- THE SEO & LINK PREVIEW MAGIC ---

export const metadata: Metadata = {
  metadataBase: new URL("https://www.helanza.com"), // <-- ADD THIS EXACT LINE
  title: "Helanza Ind. | Custom Apparel Manufacturing",
  description:
    "Your direct OEM/ODM factory partner in Sialkot, Pakistan. We specialize in custom tracksuits, sports uniforms, and premium fitness wear.",
  openGraph: {
    title: "Helanza Ind. | Custom Apparel Manufacturing",
    description:
      "Direct OEM/ODM factory in Sialkot, Pakistan. High-quality custom activewear and uniforms.",
    url: "https://www.helanza.com", // Change this when you get your real domain!
    siteName: "Helanza Ind.",
    images: [
      {
        // This is the image WhatsApp will show!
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
        {/* We can add your Footer here later! */}
        {/* 7. FOOTER */}
        <div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
