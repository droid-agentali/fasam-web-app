"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import ContactSection from "@/components/ContactSection";
import { aboutFaqs } from "@/data/about-faqs";
import productsData from "@/data/products.json";
import { slugifyProduct, type Product } from "@/lib/product-catalog";
import Image from "next/image";

// Module-level cache: keeps featured products identical while navigating between pages during a session,
// but generates a fresh random set whenever the user refreshes/reloads the page.
let sessionFeaturedProducts: Product[] | null = null;

export default function Home() {
  // --- HERO SLIDER STATE ---
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeHomeFaq, setActiveHomeFaq] = useState<number | null>(0);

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
        : "bg-black border-2 border-white/40 hover:bg-brand-navy hover:border-brand-navy hover:text-white text-white font-bold text-sm sm:text-base px-6 py-3 rounded-xl shadow-md transition-all duration-300 inline-flex items-center active:scale-95 cursor-pointer select-none";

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
      image: "/images/factory-hero.jpg",
    },
    {
      icon: "📦",
      title: "Low MOQ & Fast Samples",
      desc: "Low minimum order quantities starting from small batches to scale with emerging brands, teams, and private labels.",
      image: "/images/cutting.png",
    },
    {
      icon: "✅",
      title: "Export-Grade Quality",
      desc: "Strict multi-stage quality control checking fabric GSM, stitching strength, color accuracy, and fit before dispatch.",
      image: "/images/quality.png",
    },
    {
      icon: "🌎",
      title: "Worldwide Fast Shipping",
      desc: "Fast production turnaround with reliable door-to-door global shipping, customs support, and export documentation.",
      image: "/images/shipping.png",
    },
  ];

  const manufacturingRange = [
    { name: "Jackets", image: "/images/jackets.png", href: "/products?category=Jackets" },
    { name: "Tracksuits", image: "/images/tracksuits.png", href: "/products?category=Tracksuits" },
    { name: "Uniforms", image: "/images/uniforms.png", href: "/products?category=Uniforms" },
    { name: "Fitness", image: "/images/fitness.png", href: "/products?category=Fitness" },
    { name: "Women wear", image: "/images/women-wear.png", href: "/products?category=Women+wear" },
  ];

  return (
    <div className="w-full bg-black text-white">
      {/* 1. HERO SLIDER */}
      <section className="relative w-full min-h-[78vh] lg:min-h-[720px] lg:h-[82vh] overflow-hidden bg-black">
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

              {/* Layered black/white lighting keeps white text readable while preserving the hero photo. */}
              <div className="block sm:hidden absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-white/10 pointer-events-none z-10" />
              <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-black/95 via-black/45 to-white/10 pointer-events-none z-10" />
              <div className="hidden lg:block absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none z-10" />
            </div>

            {/* HERO TEXT & CONTENT OVERLAY WITH BLACK FONT */}
            <div className="relative z-20 h-full max-w-3xl mx-6 sm:mx-12 px-0 lg:px-16 flex flex-col justify-center pt-16 pb-28 md:pb-24">
              <div className="max-w-2xl text-left">
                {/* BADGE TAG */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.5 }}
                  className="hidden lg:inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/85 border border-white/20 text-xs sm:text-sm font-extrabold text-brand-navy mb-6 shadow-md"
                >
                  {slides[currentSlide].badge}
                </motion.div>

                {/* MAIN HEADLINE IN BLACK */}
                <motion.h1
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.5 }}
                  className="text-3xl lg:text-4xl font-black text-brand-navy tracking-tight leading-[1.1] mb-6 drop-shadow-sm"
                >
                  {slides[currentSlide].title}
                </motion.h1>

                {/* SUBTITLE IN BLACK / DARK SLATE */}
                <motion.p
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.5 }}
                  className="text-sm sm:text-base lg:text-lg lg:mr-12 text-white mb-8 leading-relaxed drop-shadow-xs"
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
          className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/85 hover:bg-brand-navy border border-white/30 text-white items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-lg cursor-pointer"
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
          className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/85 hover:bg-brand-navy border border-white/30 text-white items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-lg cursor-pointer"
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

      {/* Alibaba account verification */}
      <section className="border-b border-white/10 bg-black">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3 rounded-2xl border border-[#f90]/30 bg-[#f90]/10 px-4 py-4 text-center sm:justify-start">
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#f90] text-lg font-black text-black"
            >
              A
            </span>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#ffb84d]">
                Alibaba Membership
              </p>
              <p className="mt-1 text-sm font-bold text-white sm:text-base">
                Fasam International has an Alibaba Basic Plus account
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ADVANTAGES BENTO */}
      <section className="py-20 bg-[#111111] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-black tracking-[0.22em] text-brand-navy uppercase">Built for serious brands</span>
              <h2 className="mt-3 text-3xl md:text-5xl font-black tracking-tight text-white">
                Manufacturing, engineered around your brand.
              </h2>
            </div>
            <p className="max-w-md text-gray-300 text-base leading-relaxed">
              Direct factory communication, controlled sampling, and export-ready production in one workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
            {advantages.map((adv, idx) => (
              <motion.article
                key={adv.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className={`group relative min-h-[220px] overflow-hidden rounded-[28px] border border-white/10 bg-[#343C46] p-7 md:p-8 hover:border-brand-navy transition-colors ${
                  idx === 0 ? "lg:col-span-6 lg:row-span-2" : idx === 1 ? "lg:col-span-6" : "lg:col-span-3"
                }`}
              >
                <Image
                  src={adv.image}
                  alt=""
                  fill
                  sizes={idx === 0 || idx === 1 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 100vw, 25vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/65 to-black/20" />
                <div className="relative z-10 flex h-full min-h-[164px] flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/15 bg-black/20 text-2xl">
                      {adv.icon}
                    </span>
                    <span className="text-xs font-black text-white/40">0{idx + 1}</span>
                  </div>
                  <div className="mt-10">
                    <h3 className="text-xl md:text-2xl font-black text-white group-hover:text-brand-navy transition-colors">
                      {adv.title}
                    </h3>
                    <p className="mt-3 text-sm md:text-base leading-relaxed text-gray-200">{adv.desc}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
            <div>
              <span className="text-xs font-black tracking-[0.22em] text-brand-navy uppercase">Selected styles</span>
              <h2 className="mt-3 text-3xl md:text-5xl font-black text-white">Featured products</h2>
            </div>
            <Link href="/products" className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-white hover:border-brand-navy hover:text-brand-navy transition-colors">
              View full catalog <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredProductsList.map((product, idx) => (
              <Link href={`/products/${slugifyProduct(product)}`} key={`${product.id}-${idx}`} className="group">
                <motion.article
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className="overflow-hidden rounded-[24px] border border-white/10 bg-[#343C46] transition-[border-color,transform] duration-300 group-hover:-translate-y-1 group-hover:border-brand-navy"
                >
                  <div className="relative aspect-[4/5] bg-[#343C46]" data-protected-image="true">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      draggable={false}
                      className="object-contain p-5 transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="border-t border-white/10 bg-[#4B5460] p-5">
                    <h3 className="text-base font-black text-white group-hover:text-brand-navy transition-colors">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs font-mono text-gray-200">{product["item-code"]}</p>
                  </div>
                </motion.article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CATEGORY MOSAIC */}
      <section className="py-20 bg-[#111111] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <span className="text-xs font-black tracking-[0.22em] text-brand-navy uppercase">Explore manufacturing</span>
              <h2 className="mt-3 text-3xl md:text-5xl font-black text-white">Built across every category</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {manufacturingRange.map((cat, idx) => (
              <Link href={cat.href} key={cat.name} className="group">
                <motion.article
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="relative h-[360px] sm:h-[390px] lg:h-[420px] overflow-hidden rounded-[24px] border border-white/10 bg-[#343C46]"
                >
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/15 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5 md:p-7">
                    <h3 className="text-xl md:text-2xl font-black text-white">{cat.name}</h3>
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-navy text-white transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </motion.article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section id="faq" className="border-y border-white/10 bg-[#111111] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 grid gap-5 md:grid-cols-[.7fr_1.3fr] md:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-brand-navy">
                Buyer information
              </p>
              <h2 className="mt-3 text-3xl font-black leading-none text-white sm:text-4xl">
                Questions before production.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-gray-300 sm:text-base">
              Clear answers for brands planning custom apparel, sampling, MOQs,
              sizing, materials, payments, and delivery.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {aboutFaqs.slice(0, 6).map((faq, index) => {
              const isOpen = activeHomeFaq === index;

              return (
                <article
                  key={faq.q}
                  className={`overflow-hidden rounded-[22px] border transition-colors ${
                    isOpen
                      ? "border-brand-navy bg-[#343C46]"
                      : "border-white/10 bg-[#343C46] hover:border-white/20"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveHomeFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6 sm:py-6"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-black leading-6 text-white sm:text-base">
                      {faq.q}
                    </span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-xl transition-transform ${
                        isOpen ? "rotate-45 bg-brand-navy text-white" : "text-gray-300"
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p className="border-t border-white/10 px-5 py-5 text-sm leading-6 text-gray-300 sm:px-6 sm:text-base">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CTA */}
      <section className="py-16 md:py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[32px] border border-brand-navy/50 bg-brand-navy px-6 py-12 md:px-12 md:py-16">
            <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border-[40px] border-white/10" />
            <div className="relative max-w-3xl">
              <span className="text-xs font-black tracking-[0.22em] text-white/80 uppercase">Start a production run</span>
              <h2 className="mt-4 text-3xl md:text-5xl font-black leading-tight text-white">
                Ready to turn your next collection into reality?
              </h2>
              <p className="mt-5 max-w-2xl text-base md:text-lg text-white/80">
                Share your style, target quantity, and timeline. Our team will help you plan the fastest path to production.
              </p>
              <a href="#contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-black text-black hover:bg-black hover:text-white transition-colors">
                Get a custom quote <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONTACT SECTION */}
      <div className="bg-black text-white">
        <ContactSection />
      </div>
    </div>
  );
}
