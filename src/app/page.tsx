"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import ContactSection from "@/components/ContactSection";
import productsData from "@/data/products.json";
import { slugifyProduct, type Product } from "@/lib/product-catalog";
import Image from "next/image";

// Module-level cache: keeps featured products identical while navigating between pages during a session,
// but generates a fresh random set whenever the user refreshes/reloads the page.
let sessionFeaturedProducts: Product[] | null = null;

export default function Home() {
  // --- HERO SLIDER STATE ---
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      badge: "⚽ High Performance • Pro Sublimation & Teamwear",
      title: "Custom Sportswear & Team Uniform Manufacturer",
      subtitle:
        "Pro-grade OEM sportswear factory manufacturing sublimated jerseys, team kits, and athletic wear for soccer, basketball, baseball, and fitness brands.",
      button: "Inquire Team Kits",
      link: "/products?category=Uniforms",
      secondaryButton: "Get Fast Quote",
      secondaryLink: "#contact",
      image: "/images/hero-3.png",
      mobileImage: "/images/mobile-hero-3.png",
    },
    {
      badge: "✨ Genuine Factory Direct • Sialkot, Pakistan",
      title: "Custom Apparel & Tracksuit Manufacturer",
      subtitle:
        "Leading OEM & ODM cut & sew factory in Pakistan. Custom tracksuits, fleece hoodies, sweatsuits, and private label apparel crafted for global brands.",
      button: "Start Custom Order",
      link: "#contact",
      secondaryButton: "Explore Tracksuits",
      secondaryLink: "/products?category=Tracksuits",
      image: "/images/hero-2.png",
      mobileImage: "/images/mobile-hero-2.png",
    },
    {
      badge: "❄️ Premium Outerwear • Cut & Sew Specialists",
      title: "Custom Winter Wear & Jacket Manufacturer",
      subtitle:
        "Custom puffer jackets, varsity jackets, bomber jackets, and winter outerwear engineered with high-density warmth, custom embroidery, and premium trims.",
      button: "View Jacket Options",
      link: "/products?category=Jackets",
      secondaryButton: "Request Quote",
      secondaryLink: "#contact",
      image: "/images/hero-1.png",
      mobileImage: "/images/mobile-hero-1.png",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const renderHeroCta = (
    text: string,
    href: string,
    variant: "primary" | "secondary"
  ) => {
    const isAnchor = href.startsWith("#");

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (isAnchor) {
        e.preventDefault();
        const targetId = href.replace("#", "");
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    };

    const baseClass =
      variant === "primary"
        ? "bg-brand-navy hover:bg-brand-dark text-white font-extrabold text-sm sm:text-base px-6 py-3 rounded-xl shadow-lg transition-all duration-300 inline-flex items-center gap-2.5 group active:scale-95 cursor-pointer select-none"
        : "bg-white border-2 border-brand-dark hover:bg-brand-dark hover:text-white text-brand-dark font-bold text-sm sm:text-base px-6 py-3 rounded-xl shadow-md transition-all duration-300 inline-flex items-center active:scale-95 cursor-pointer select-none";

    const content = (
      <>
        <span>{text}</span>
        {variant === "primary" && (
          <svg
            className="w-5 h-5 group-hover:translate-x-1 transition-transform"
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
        )}
      </>
    );

    if (isAnchor) {
      return (
        <a href={href} onClick={handleClick} className={baseClass}>
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={baseClass}>
        {content}
      </Link>
    );
  };

  // --- FEATURED PRODUCTS (STAYS SAME ON PAGE NAVIGATION, REFRESHES ON PAGE RELOAD) ---
  const [featuredProductsList, setFeaturedProductsList] = useState<Product[]>(() =>
    sessionFeaturedProducts ?? (productsData as Product[]).slice(0, 4)
  );

  useEffect(() => {
    if (!sessionFeaturedProducts) {
      const allProducts = productsData as Product[];
      const shuffled = [...allProducts].sort(() => 0.5 - Math.random());
      sessionFeaturedProducts = shuffled.slice(0, 4);
    }
    setFeaturedProductsList(sessionFeaturedProducts);
  }, []);

  // --- CONTENT ARRAYS ---
  const advantages = [
    {
      icon: "🏭",
      title: "Direct OEM/ODM Factory",
      desc: "Genuine Sialkot apparel factory with complete cut & sew, sublimation, and tech-pack execution — no middlemen markup.",
    },
    {
      icon: "📦",
      title: "Low MOQ & Fast Samples",
      desc: "Low minimum order quantities starting from small batches to scale with emerging brands, teams, and private labels.",
    },
    {
      icon: "✅",
      title: "Export-Grade Quality",
      desc: "Strict multi-stage quality control checking fabric GSM, stitching strength, color accuracy, and fit before dispatch.",
    },
    {
      icon: "🌎",
      title: "Worldwide Fast Shipping",
      desc: "Fast production turnaround with reliable door-to-door global shipping, customs support, and export documentation.",
    },
  ];

  const manufacturingRange = [
    { name: "Jackets", image: "/images/jackets.png", href: "/products?category=Jackets" },
    { name: "Tracksuits", image: "/images/tracksuits.png", href: "/products?category=Tracksuits" },
    { name: "Uniforms", image: "/images/uniforms.png", href: "/products?category=Uniforms" },
    { name: "Shortsets", image: "/images/shortsets.png", href: "/products?category=Shortsets" },
    { name: "Fitness", image: "/images/fitness.png", href: "/products?category=Fitness" },
    { name: "Women wear", image: "/images/women-wear.png", href: "/products?category=Women+wear" },
  ];

  return (
    <div className="w-full bg-white text-brand-dark">
      {/* 1. HERO SLIDER */}
      <section className="relative w-full min-h-[85vh] lg:h-[90vh] overflow-hidden bg-white">
        {/* SLIDE BACKGROUND & CONTENT */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0 w-full h-full"
          >
            {/* FULL BACKGROUND IMAGE - NO GRADIENTS OR TRANSPARENCY OVERLAYS */}
            <div className="absolute inset-0 z-0">
              <motion.div
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 5.5, ease: "easeOut" }}
                className="relative w-full h-full"
              >
                {/* Desktop / Tablet Background */}
                <Image
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].title}
                  fill
                  priority
                  loading="eager"
                  quality={95}
                  sizes="(min-width: 640px) 100vw, 1px"
                  className="hidden sm:block object-cover object-right md:object-right"
                />
                {/* Mobile Background */}
                <Image
                  src={
                    slides[currentSlide].mobileImage ??
                    slides[currentSlide].image
                  }
                  alt={slides[currentSlide].title}
                  fill
                  priority
                  loading="eager"
                  quality={90}
                  sizes="(max-width: 639px) 100vw, 1px"
                  className="block sm:hidden object-cover object-center"
                />
              </motion.div>

              {/* WHITE TRANSPARENCY OVERLAY FOR MOBILE ONLY - ZERO OVERLAY ON DESKTOP */}
              <div className="block sm:hidden absolute inset-0 bg-white/75 pointer-events-none z-10" />
            </div>

            {/* HERO TEXT & CONTENT OVERLAY WITH BLACK FONT */}
            <div className="relative z-20 h-full max-w-2xl mx-6 sm:mx-12 px-0 lg:px-16 flex flex-col justify-center pt-16 pb-28 md:pb-24">
              <div className="max-w-2xl text-left">
                {/* BADGE TAG */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.5 }}
                  className="hidden lg:inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-gray-300 text-xs sm:text-sm font-extrabold text-brand-dark mb-6 shadow-md"
                >
                  {slides[currentSlide].badge}
                </motion.div>

                {/* MAIN HEADLINE IN BLACK */}
                <motion.h1
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.5 }}
                  className="text-3xl lg:text-4xl font-black text-brand-dark tracking-tight leading-[1.1] mb-6 drop-shadow-sm"
                >
                  {slides[currentSlide].title}
                </motion.h1>

                {/* SUBTITLE IN BLACK / DARK SLATE */}
                <motion.p
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.5 }}
                  className="text-sm sm:text-base lg:text-lg lg:mr-12 text-gray-900 mb-8 leading-relaxed drop-shadow-xs"
                >
                  {slides[currentSlide].subtitle}
                </motion.p>

                {/* DUAL CTA BUTTONS */}
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.5 }}
                  className="flex flex-wrap items-center gap-4"
                >
                  {renderHeroCta(
                    slides[currentSlide].button,
                    slides[currentSlide].link,
                    "primary"
                  )}
                  {renderHeroCta(
                    slides[currentSlide].secondaryButton,
                    slides[currentSlide].secondaryLink,
                    "secondary"
                  )}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* MANUAL NAVIGATION CONTROLS (DESKTOP PREV / NEXT ARROWS) */}
        <button
          onClick={prevSlide}
          className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white hover:bg-gray-100 border border-gray-300 text-brand-dark items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-lg cursor-pointer"
          aria-label="Previous slide"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white hover:bg-gray-100 border border-gray-300 text-brand-dark items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-lg cursor-pointer"
          aria-label="Next slide"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>

        {/* BOTTOM FLOATING BAR: STATS + PAGINATION + SCROLL INDICATOR */}
        <div className="hidden lg:flex absolute bottom-0 left-1/2 -translate-x-1/2 z-30 w-full max-w-7xl px-6 sm:px-10 lg:px-16 pb-8 pt-4 flex-row justify-center items-center gap-6 pointer-events-none">


          {/* SLIDE INDICATORS */}
          <div className="flex items-center gap-2.5 pointer-events-auto">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2.5 transition-all duration-500 rounded-full cursor-pointer ${currentSlide === idx
                  ? "w-10 bg-brand-navy shadow-md"
                  : "w-2.5 bg-gray-300 hover:bg-gray-400"
                  }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>

        {/* MOBILE SLIDE INDICATORS */}
        <div className="flex lg:hidden absolute bottom-4 left-1/2 -translate-x-1/2 z-30 items-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${currentSlide === idx
                ? "w-8 bg-brand-navy shadow-sm"
                : "w-2 bg-gray-400/60"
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
          {featuredProductsList.map((product, idx) => (
            <Link href={`/products/${slugifyProduct(product)}`} key={`${product.id}-${idx}`}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/5] bg-gray-50 flex items-center justify-center p-4 overflow-hidden" data-protected-image="true">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    draggable={false}
                    className="object-contain p-4 group-hover:scale-105 transition-transform duration-500 select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 z-10 bg-transparent select-none pointer-events-auto" />
                </div>
                <div className="p-4 text-center border-t border-gray-100 mt-auto">
                  <h3 className="text-lg font-bold text-[#1F2937] group-hover:text-[#1E3A8A] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs font-mono text-brand-slate mt-1">
                    {product["item-code"]}
                  </p>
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
              <Link href={cat.href} key={idx}>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="relative h-64 md:h-80 rounded-xl overflow-hidden group shadow-lg cursor-pointer bg-gray-200"
                >
                  <div data-protected-image="true" className="relative w-full h-full">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      draggable={false}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100 select-none pointer-events-none"
                    />
                  </div>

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
