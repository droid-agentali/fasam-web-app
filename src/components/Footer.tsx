"use client";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0b0b0b] border-t border-white/10 pt-14 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_.8fr_.8fr_1fr] gap-10 mb-12">
          {/* Column 1: Fasam International */}
          <div>
            <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-5 flex justify-start items-center">
              <span>
                <Image
                  src="/icon.png"
                  alt="Fasam International Logo"
                  width={48}
                  height={48}
                  className="inline-block mr-3 p-1"
                />
              </span>
              <span>FASAM INTERNATIONAL</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Manufacturer from Sialkot, Pakistan. Your trusted partner for
              custom-made apparel and sportswear.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#f90]/30 bg-[#f90]/10 px-3 py-2 text-xs font-bold text-white">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-[#f90] text-xs font-black text-black">
                A
              </span>
              Alibaba Basic Plus Account
            </p>
          </div>

          {/* Column 2: Support */}
          <div>
            <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-6">
              SUPPORT
            </h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li>
                <Link
                  href="/#faq"
                  className="hover:text-brand-navy transition-colors"
                >
                  Help & FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-brand-navy transition-colors"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-brand-navy transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-6">
              QUICK LINKS
            </h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li>
                <Link
                  href="/"
                  className="hover:text-brand-navy transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-brand-navy transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="hover:text-brand-navy transition-colors"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-brand-navy transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-brand-navy transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Get In Touch & Follow Us */}
          <div>
            <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-6">
              GET IN TOUCH
            </h3>
            <ul className="space-y-4 text-sm text-gray-300 mb-8">
              <li>
                <a
                  href="mailto:info@fasaminternational.com"
                  className="hover:text-brand-navy transition-colors"
                >
                  info@fasaminternational.com
                </a>
              </li>
              <li>Sialkot, Pakistan</li>
            </ul>

            <h3 className="text-xs font-bold tracking-widest text-white uppercase mb-4">
              FOLLOW US
            </h3>
            <div className="flex space-x-4">
              {/* Facebook */}
              <a
                href="https://www.facebook.com/profile.php?id=61582720753301"
                className="text-gray-400 hover:text-brand-navy transition-colors"
              >
                <svg
                  className="w-7 h-7"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
              {/* Twitter/X */}
              <a
                href="https://x.com/FasamInd"
                className="text-gray-400 hover:text-brand-navy transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.95H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Divider */}
        <div className="border-t border-gray-200 pt-8 text-center">
          <p className="text-gray-400 text-sm font-medium">
            © {new Date().getFullYear()} Fasam International. All Rights Reserved.
          </p>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/923466818926"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-brand-navy text-white p-4 rounded-full shadow-lg animate-bounce hover:animate-none hover:bg-red-800 hover:scale-110 transition-all z-50 flex items-center justify-center"
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </footer>
  );
}
