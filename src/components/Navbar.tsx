"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image"; // <-- 1. Imported the Image component
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navItems = ["Home", "Products", "About", "Contact"];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* --- UPDATED LOGO SECTION --- */}
          <Link
            href="/"
            className="flex-shrink-0 flex items-center gap-3 group"
          >
            {/* The Logo Image */}
            <div className="relative w-10 h-10 md:w-12 md:h-12 overflow-hidden rounded-md flex-shrink-0">
              <Image
                src="/icon.png"
                alt="Helanza Ind. Logo"
                fill
                sizes="(max-width: 768px) 40px, 48px" /* <-- ADD THIS EXACT LINE */
                className="object-contain group-hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>
            {/* The Brand Text */}
            <span className="font-bold text-2xl text-brand-dark tracking-tight group-hover:text-brand-navy transition-colors">
              Helanza Ind.
            </span>
          </Link>
          {/* --------------------------- */}

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item}
                href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              >
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-brand-dark hover:text-brand-navy active:text-brand-navy font-medium px-3 py-2 rounded-md transition-colors"
                >
                  {item}
                </motion.span>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-brand-dark hover:text-brand-navy focus:outline-none active:text-brand-navy p-2"
            >
              <svg
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-200 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2 shadow-inner">
              {navItems.map((item) => (
                <Link
                  key={item}
                  href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)} // Close menu on click
                  className="block"
                >
                  <motion.div
                    whileTap={{ scale: 0.98, backgroundColor: "#f8fafc" }}
                    className="text-brand-dark font-medium px-4 py-3 rounded-md active:text-brand-navy active:bg-gray-50 border-l-4 border-transparent active:border-brand-navy transition-all"
                  >
                    {item}
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
