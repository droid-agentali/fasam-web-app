"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center bg-black px-6 text-white">
      <div className="text-center">
        {/* Animated Icon/Number */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-9xl font-extrabold text-brand-navy/20 mb-4"
        >
          404
        </motion.div>

        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Page Not Found
        </h1>

        <p className="text-gray-300 mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get
          you back to browsing our custom apparel.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-brand-navy text-white px-8 py-3 rounded-xl font-bold hover:bg-white hover:text-black"
            >
              Back to Home
            </motion.button>
          </Link>

          <Link href="/products">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-brand-navy text-brand-dark px-8 py-3 rounded-xl font-bold hover:bg-brand-navy hover:text-white transition-all"
            >
              View Products
            </motion.button>
          </Link>
        </div>

        <div className="mt-12">
          <p className="text-sm text-gray-400">
            Need immediate help?{" "}
            <a
              href="https://wa.me/923229899003"
              className="text-brand-navy font-bold underline"
            >
              WhatsApp Us
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
