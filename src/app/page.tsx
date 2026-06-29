"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import ContactSection from "@/components/ContactSection";
import featuredProducts from "@/data/featured-products.json";
import Image from "next/image";

export default function Home() {
  // --- HERO SLIDER STATE ---
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Your Premier Partner in Custom Apparel",
      subtitle:
        "High-quality manufacturing exporter from Sialkot, Pakistan. We bring your designs to life.",
      button: "Start Your Project",
      link: "#contact",
      image: "/images/hero-1.png",
      // mobile-specific image (will display on small screens only)
      mobileImage: "/images/mobile-hero-1.png",
    },
    {
      title: "Custom Tracksuits & Sweatsuits",
      subtitle:
        "Full OEM/ODM service for premium fleece, polyester, and cut-and-sew designs.",
      button: "See Tracksuit Options",
      link: "/products",
      image: "/images/hero-2.png",
      mobileImage: "/images/mobile-hero-2.png",
    },
    {
      title: "Sublimated Team Uniforms",
      subtitle:
        "Vibrant, custom-designed kits for soccer, basketball, baseball, and more. Export globally.",
      button: "Inquire About Uniforms",
      link: "/products",
      image: "/images/hero-3.png",
      mobileImage: "/images/mobile-hero-3.png",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // --- RANDOMIZED FEATURED PRODUCTS ---
  const [randomFeatured, setRandomFeatured] = useState<typeof featuredProducts>(
    [],
  );

  useEffect(() => {
    const shuffled = [...featuredProducts].sort(() => 0.5 - Math.random());
    setRandomFeatured(shuffled.slice(0, 4));
  }, []);

  // --- CONTENT ARRAYS ---
  const advantages = [
    {
      icon: "🏭",
      title: "Genuine Sialkot Factory",
      desc: "We are a real OEM/ODM factory, not a middleman.",
    },
    {
      icon: "✅",
      title: "Export-Grade Quality",
      desc: "Our multi-stage quality control process ensures every garment meets standards.",
    },
    {
      icon: "🌎",
      title: "Global Export Expertise",
      desc: "We handle all logistics and export documentation to get your order to your place.",
    },
  ];

  const manufacturingRange = [
    { name: "Jackets", image: "/images/jackets.png" },
    { name: "Tracksuits", image: "/images/tracksuits.png" },
    { name: "Uniforms", image: "/images/uniforms.png" },
    { name: "Shortsets", image: "/images/shortsets.png" },
    { name: "Fitness", image: "/images/fitness.png" },
    { name: "Women wear", image: "/images/women-wear.png" },
  ];

  return (
    <div className="w-full">
      {/* 1. HERO SLIDER */}
      <section className="relative w-full h-[85vh] lg:h-[85vh] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-full"
          >
            {/* --- FULL BACKGROUND IMAGE --- */}
            <div className="absolute inset-0 z-0">
              <div className="relative w-full h-full">
                {/* Desktop / larger screens image */}
                <Image
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].title}
                  fill
                  priority // CRITICAL: This ensures the first slide loads immediately
                  sizes="100vw" // This is a full-screen background
                  className="hidden sm:block object-cover object-right md:object-right transition-opacity duration-1000"
                />

                {/* Mobile-only image (renders only on small screens) */}
                <Image
                  src={
                    slides[currentSlide].mobileImage ??
                    slides[currentSlide].image
                  }
                  alt={slides[currentSlide].title}
                  fill
                  sizes="100vw"
                  className="block sm:hidden object-cover object-center transition-opacity duration-1000"
                />
              </div>

              {/* Subtle dark overlay to ensure text readability */}
              <div className="absolute inset-0 bg-black/70 md:bg-black/20 lg:bg-gradient-to-r lg:from-black/60 lg:to-transparent z-10" />
            </div>

            {/* --- CONTENT OVERLAY --- */}
            <div className="relative z-10 h-full max-w-4xl mx-auto lg:mx-0 px-6 sm:px-10 lg:px-24 flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-3xl md:text-4xl lg:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-xl"
              >
                {slides[currentSlide].title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-lg md:text-xl lg:text-2xl text-gray-100 mb-10 max-w-2xl drop-shadow-md"
              >
                {slides[currentSlide].subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <Link href={slides[currentSlide].link}>
                  <button className="bg-[#1E3A8A] text-white font-extrabold text-lg px-10 py-4 rounded-xl hover:bg-brand-dark transition-all shadow-2xl active:scale-95">
                    {slides[currentSlide].button}
                  </button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* --- NAVIGATION DOTS --- */}
        <div className="absolute bottom-10 left-0 right-0 flex justify-center space-x-4 z-30">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 transition-all duration-300 rounded-full ${
                currentSlide === idx
                  ? "w-12 bg-[#1E3A8A]"
                  : "w-6 bg-white/40 hover:bg-white/70"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 2. THE HELANZA IND. ADVANTAGE */}
      <section className="py-20 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1F2937] mb-4">
            The Helanza Ind. Advantage
          </h2>
          <p className="text-[#475569] text-lg mb-12">
            Your trusted partner for high-quality, custom apparel.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {advantages.map((adv, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
              >
                <div className="text-5xl mb-4">{adv.icon}</div>
                <h3 className="text-xl font-bold text-[#1F2937] mb-3">
                  {adv.title}
                </h3>
                <p className="text-[#475569]">{adv.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS (SIMPLE LINK TO /PRODUCTS) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1F2937] mb-4">
            Featured Products
          </h2>
          <p className="text-[#475569] text-lg">
            A look at some of our most popular manufacturing items.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {randomFeatured.map((product, idx) => (
            <Link href="/products" key={product.id + idx}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/5] bg-gray-50 flex items-center justify-center p-4 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 text-center border-t border-gray-100 mt-auto">
                  <h3 className="text-lg font-bold text-[#1F2937] group-hover:text-[#1E3A8A] transition-colors">
                    {product.name}
                  </h3>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. OUR FULL MANUFACTURING RANGE (SIMPLE LINK TO /PRODUCTS) */}
      <section className="py-20 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1F2937] mb-4">
            Our Full Manufacturing Range
          </h2>
          <p className="text-[#475569] text-lg mb-12">
            Explore all the product categories we can produce for your brand.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {manufacturingRange.map((cat, idx) => (
              <Link href="/products" key={idx}>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="relative h-64 md:h-80 rounded-xl overflow-hidden group shadow-lg cursor-pointer bg-gray-200"
                >
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end justify-center p-6 z-10">
                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:-translate-y-2 transition-transform duration-300 drop-shadow-md text-center">
                      {cat.name}
                    </h3>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DEDICATED CTA SECTION */}
      <section className="w-full bg-[#1E3A8A] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-white mb-6"
          >
            Ready to Start Manufacturing?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-blue-100 text-lg md:text-xl mb-10"
          >
            Get a free quote today. We guarantee high quality, fast turnaround,
            and direct communication.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <a
              href="#contact"
              className="inline-block bg-white text-[#1E3A8A] font-extrabold text-lg px-10 py-4 rounded-xl shadow-lg hover:bg-gray-100 hover:scale-105 active:scale-95 transition-all"
            >
              Get Your Custom Quote
            </a>
          </motion.div>
        </div>
      </section>

      {/* 6. CONTACT SECTION */}
      <div className="bg-white">
        <ContactSection />
      </div>
    </div>
  );
}
