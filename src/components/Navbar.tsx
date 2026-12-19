"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#111111]/96 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18 md:h-20">
          {/* --- LOGO SECTION --- */}
          <Link
            href="/"
            className="flex-shrink-0 flex items-center gap-3 group"
          >
            {/* The Logo Image */}
            <div className="relative w-10 h-10 overflow-hidden rounded-full border border-white/15 flex-shrink-0 bg-white p-1.5">
              <Image
                src="/icon.png"
                alt="Fasam International Logo"
                fill
                sizes="(max-width: 768px) 40px, 48px"
                className="object-contain group-hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>
            {/* The Brand Text */}
            <span className="flex flex-col">
              <span className="font-extrabold text-base md:text-lg text-white tracking-tight group-hover:text-brand-navy transition-colors">
                Fasam International
              </span>
              <span className="mt-0.5 text-[9px] font-black uppercase tracking-[0.12em] text-[#ffb84d] md:text-[10px]">
                Alibaba Basic Plus Account
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`font-semibold text-sm px-4 py-2 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "rounded-full bg-brand-navy text-white font-bold"
                      : "rounded-full text-gray-300 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            {/* Request Quote Desktop CTA Button */}
            <Link
              href="/contact"
              className="ml-2 rounded-full bg-white px-5 py-3 text-brand-navy font-black text-xs lg:text-sm hover:bg-brand-navy hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>Request Quote</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center">
            <button
              type="button"
              onClick={toggleMenu}
              className="text-white hover:text-brand-navy focus:outline-none p-2 rounded-xl hover:bg-white/10 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              <svg
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* ABSOLUTE MOBILE MENU DROPDOWN WITH HIGH Z-INDEX */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full inset-x-0 w-full bg-[#111111] border-b border-white/10 z-50"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href);

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`block font-semibold text-base px-4 py-3 rounded-xl transition-all ${
                      isActive
                        ? "bg-brand-navy text-white font-bold"
                        : "text-white hover:bg-white/10"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}

              {/* Request Quote Mobile CTA Button */}
              <div className="pt-2">
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="w-full bg-brand-navy hover:bg-brand-dark text-white font-extrabold text-base py-3 px-4 rounded-xl shadow-md transition-all active:scale-95 text-center flex items-center justify-center gap-2"
                >
                  <span>Request Quote</span>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

