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
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-200/80 shadow-xs transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* --- LOGO SECTION --- */}
          <Link
            href="/"
            className="flex-shrink-0 flex items-center gap-3 group"
          >
            {/* The Logo Image */}
            <div className="relative w-10 h-10 md:w-12 md:h-12 overflow-hidden rounded-xl border border-gray-100 shadow-2xs flex-shrink-0 bg-white p-1">
              <Image
                src="/images/social-preview.png"
                alt="Helanza Ind. Logo"
                fill
                sizes="(max-width: 768px) 40px, 48px"
                className="object-contain group-hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>
            {/* The Brand Text */}
            <span className="font-extrabold text-xl md:text-2xl text-brand-dark tracking-tight group-hover:text-brand-navy transition-colors">
              Helanza Ind.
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
                <Link key={item.name} href={item.href}>
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`font-semibold text-sm px-4 py-2 rounded-xl transition-all duration-200 ${
                      isActive
                        ? "bg-brand-navy text-white shadow-xs font-bold"
                        : "text-brand-dark hover:text-brand-navy hover:bg-gray-100/70"
                    }`}
                  >
                    {item.name}
                  </motion.div>
                </Link>
              );
            })}

            {/* Request Quote Desktop CTA Button */}
            <Link href="/contact" className="ml-2">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="bg-brand-navy hover:bg-brand-dark text-white font-extrabold text-xs lg:text-sm px-4 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-1.5"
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
              </motion.button>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-brand-dark hover:text-brand-navy focus:outline-none p-2 rounded-xl hover:bg-gray-100/60 transition-colors"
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
            className="md:hidden absolute top-full inset-x-0 w-full bg-white/95 backdrop-blur-xl border-b border-gray-200/90 shadow-2xl z-50 overflow-hidden"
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
                    className="block"
                  >
                    <motion.div
                      whileTap={{ scale: 0.98 }}
                      className={`font-semibold text-base px-4 py-3 rounded-xl transition-all ${
                        isActive
                          ? "bg-brand-navy text-white shadow-xs font-bold"
                          : "text-brand-dark hover:bg-gray-100/70"
                      }`}
                    >
                      {item.name}
                    </motion.div>
                  </Link>
                );
              })}

              {/* Request Quote Mobile CTA Button */}
              <div className="pt-2">
                <Link href="/contact" onClick={() => setIsOpen(false)}>
                  <button className="w-full bg-brand-navy hover:bg-brand-dark text-white font-extrabold text-base py-3 px-4 rounded-xl shadow-md transition-all active:scale-95 text-center flex items-center justify-center gap-2">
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
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

