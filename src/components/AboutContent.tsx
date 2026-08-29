"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { manufacturingSteps } from "@/data/manufacturing-steps";
import { aboutFaqs } from "@/data/about-faqs";

export default function AboutContent({ lastUpdated }: { lastUpdated: string }) {
  // 4 Testimonials Carousel Data
  const testimonials = [
    {
      text: "Helanza Ind.'s direct manufacturing approach changed everything for us. Quality is consistent, and our apparel production runs smoothly from prototype to global delivery.",
      name: "Mark S.",
    },
    {
      text: "Finding a real apparel manufacturing factory in Sialkot was critical for our brand. Helanza's attention to detail in OEM cut-and-sew and private labeling is superb.",
      name: "Linnea J.",
    },
    {
      text: "Logistics from Pakistan are seamless. We received our Baseball kits faster than expected, and the sublimation quality is top-tier.",
      name: "Coach D.",
    },
    {
      text: "Their flexible MOQs allowed our brand to launch effortlessly. In-house sampling and precision stitching made our gym hoodies amazing.",
      name: "Briony F.",
    },
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Auto-rotate by 1 every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  // 4 Core Manufacturing Pillars
  const factoryPillars = [
    {
      title: "Direct Factory Access",
      tag: "Zero Middlemen",
      desc: "Communicate directly with our Sialkot production team and master tailors. No broker markups, no communication gaps, and complete production oversight.",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h4m-4 0V11m0 0h4m-4 0H7" />
        </svg>
      ),
    },
    {
      title: "Flexible Low MOQs",
      tag: "15-30 Pcs Start",
      desc: "Test new drops and scale collections with ease. Low minimum order quantities built specifically for emerging brands, athletic clubs, and boutique gyms.",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      title: "Full In-House Execution",
      tag: "Under One Roof",
      desc: "Tech pack development, digital pattern grading, precision cut-and-sew, embroidery, and sublimation all handled in our dedicated facility.",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
    },
    {
      title: "IP & Quality Protection",
      tag: "4-Stage QC + NDA",
      desc: "Comprehensive multi-stage inspection from raw fabric intake to final packing, backed by binding NDAs to safeguard your proprietary designs.",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
  ];

  const trustCategories = [
    "Custom Sportswear",
    "Team Uniforms",
    "Gym & Fitness",
    "Streetwear",
    "Private Label Apparel",
  ];

  return (
    <div className="w-full bg-white">
      {/* 1. FACTORY HERO SECTION */}
      <section className="relative bg-white pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Content Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 flex flex-col items-start text-left"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#1E3A8A] text-xs sm:text-sm font-semibold tracking-wide uppercase mb-6 shadow-xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1E3A8A]"></span>
                </span>
                Direct OEM & ODM Factory • Sialkot, Pakistan
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1F2937] tracking-tight leading-[1.18] mb-6">
                Custom Sportswear Manufacturing,{" "}
                <span className="text-[#1E3A8A] block sm:inline">
                  Built for Growing Brands.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed mb-8 max-w-xl">
                Helanza Ind. is an apparel manufacturing facility in Sialkot, Pakistan. We partner directly with sportswear labels, gym brands, athletic teams, and private labels worldwide—delivering full cut-and-sew customization from tech pack to doorstep delivery without broker markups.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-base font-bold text-white bg-[#1E3A8A] hover:bg-blue-900 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5 group"
                >
                  <span>Request Factory Quote</span>
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>

                <a
                  href="#manufacturing-flow"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-base font-bold text-[#1E3A8A] bg-white border-2 border-blue-200 hover:border-[#1E3A8A] hover:bg-blue-50/50 rounded-xl transition-all duration-200 shadow-xs transform hover:-translate-y-0.5"
                >
                  Explore Our Process
                </a>
              </div>

              {/* Fast Stats Row */}
              <div className="grid grid-cols-2 gap-6 sm:gap-8 pt-6 border-t border-gray-100 w-full">
                <div>
                  <div className="text-xl sm:text-2xl font-black text-[#1E3A8A]">15–30 Pcs</div>
                  <div className="text-xs sm:text-sm font-medium text-[#475569]">Low MOQ Starter Runs</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-[#1E3A8A]">Worldwide</div>
                  <div className="text-xs sm:text-sm font-medium text-[#475569]">Express Door-to-Door Delivery</div>
                </div>
              </div>
            </motion.div>

            {/* Right Media Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-6 relative w-full"
            >
              <div className="relative aspect-[16/11] sm:aspect-[16/10] lg:aspect-[16/11] w-full rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-slate-900 group">
                <Image
                  src="/images/factory-hero.jpg"
                  alt="Helanza Ind. Custom Sportswear Sewing Line & Factory Floor Sialkot"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 pointer-events-none"></div>

                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-md border border-white/40 flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-xs font-bold text-[#1F2937]">Direct Sialkot Facility</span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 bg-[#1F2937]/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/20 text-white flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-[#1E3A8A] rounded-lg">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-white">Full-Spectrum OEM / ODM</p>
                      <p className="text-[11px] text-gray-300">Cut & Sew, Sublimation, Embroidery, Private Label</p>
                    </div>
                  </div>
                  <Link
                    href="/products"
                    className="hidden sm:inline-flex text-xs font-semibold text-blue-300 hover:text-white transition-colors"
                  >
                    View Catalog &rarr;
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 2. CORE FACTORY ADVANTAGES (Clean 4-Pillar Grid) */}
          <div className="mt-20 pt-16 border-t border-gray-200">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight">
                Why Partner With Helanza?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {factoryPillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.08 * idx }}
                  className="relative bg-gray-50/70 hover:bg-white rounded-2xl p-6 border border-gray-200 shadow-xs hover:shadow-md hover:border-blue-300 hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="p-3 rounded-xl bg-blue-50 text-[#1E3A8A] group-hover:bg-[#1E3A8A] group-hover:text-white transition-colors duration-300 shadow-xs">
                        {pillar.icon}
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white text-slate-700 border border-slate-200 shadow-xs">
                        {pillar.tag}
                      </span>
                    </div>

                    <h3 className="font-bold text-base text-[#1F2937] mb-2 group-hover:text-[#1E3A8A] transition-colors">
                      {pillar.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Specialized Categories Strip */}
            <div className="mt-8 bg-slate-900 rounded-2xl px-6 py-4 text-white flex flex-col md:flex-row items-center justify-between gap-4 border border-slate-800 shadow-sm">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Dedicated Production Lines:
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {trustCategories.map((cat) => (
                  <span
                    key={cat}
                    className="px-3 py-1 rounded-lg bg-white/10 text-xs font-medium text-slate-200 border border-white/10"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROCESS SECTION (Responsive: 1 col on mobile, 5 on desktop) */}
      <section id="manufacturing-flow" className="py-20 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#1F2937]">
              Our Manufacturing Flow
            </h2>
            <p className="text-[#475569] text-lg max-w-2xl mx-auto">
              Handled with precision at every step within our transparent
              facility.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {manufacturingSteps.map((step, index) => (
              <motion.div
                key={step.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-transparent rounded-xl overflow-hidden flex flex-col group relative h-64 border border-gray-200 shadow-xs"
              >
                <Image
                  src={step.image}
                  alt={`${step.name} — custom apparel manufacturing step at Helanza Ind., Sialkot`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay Content */}
                <div className="absolute inset-0 bg-black/70 p-6 flex flex-col justify-end text-center transition-all duration-300 transform lg:opacity-0 lg:translate-y-4 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 opacity-100 translate-y-0 z-10">
                  <h3 className="text-lg font-bold text-white mb-2">
                    {step.name}
                  </h3>
                  <p className="text-xs text-gray-100 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TESTIMONIALS CAROUSEL SECTION */}
      <section className="py-24 w-full bg-[#1E3A8A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Client Feedback
            </h2>
          </div>

          <div className="w-full px-2 md:px-8 flex justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full"
              >
                {[0, 1].map((offset) => {
                  const itemIndex =
                    (currentTestimonial + offset) % testimonials.length;
                  const t = testimonials[itemIndex];

                  return (
                    <div
                      key={itemIndex}
                      className={`bg-white/10 p-8 rounded-2xl border border-white/20 shadow-md backdrop-blur-xs flex-col items-center text-center ${offset === 1 ? "hidden md:flex" : "flex"}`}
                    >
                      <div className="relative w-16 h-16 rounded-full overflow-hidden mb-6 border-2 border-white/30 bg-white/10 flex items-center justify-center">
                        <span className="text-2xl font-bold text-white">
                          {t.name.charAt(0)}
                        </span>
                      </div>
                      <p className="text-lg text-white italic leading-relaxed flex-grow">
                        "{t.text}"
                      </p>
                      <div className="mt-8 pt-4 border-t border-white/20 w-full">
                        <p className="font-extrabold text-white text-lg">
                          {t.name}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center space-x-3 mt-12 w-full z-10">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentTestimonial(idx)}
                aria-label={`Go to testimonial slide ${idx + 1}`}
                className={`h-3 w-10 rounded-full transition-colors ${currentTestimonial === idx
                  ? "bg-white"
                  : "bg-white/30 hover:bg-white/60"
                  }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ SECTION */}
      <section id="faq" className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark mb-4">
              International Buyers FAQ
            </h2>
            <p className="text-brand-slate text-base sm:text-lg">
              Frequently asked questions by global sportswear brands, teams, and wholesalers sourcing from Sialkot, Pakistan.
            </p>
          </div>

          {/* 2-COLUMN GRID ON DESKTOP (4 items per col), 1-COLUMN ON MOBILE (4 items visible) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {aboutFaqs.map((faq, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden transition-all ${index >= 4 ? "hidden md:block" : "block"
                  }`}
              >
                <button
                  onClick={() =>
                    setActiveFaq(activeFaq === index ? null : index)
                  }
                  className="w-full flex justify-between items-center p-5 sm:p-6 text-left font-bold text-base sm:text-lg text-brand-dark hover:text-brand-navy transition-colors gap-4"
                >
                  <span className="leading-snug">{faq.q}</span>
                  <span
                    className={`text-brand-navy font-bold text-2xl transition-transform duration-200 flex-shrink-0 ${activeFaq === index ? "rotate-180" : ""
                      }`}
                  >
                    <svg
                      width="16"
                      height="10"
                      viewBox="0 0 18 11"
                      fill="none"
                    >
                      <path
                        d="M1 1L9 9L17 1"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>

                <AnimatePresence>
                  {activeFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-6 pt-0 sm:px-6 text-brand-slate text-sm sm:text-base leading-relaxed border-t border-gray-100 pt-3">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LEARN MORE — internal link-out to supporting blog content */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1F2937] mb-6 text-center">
            Learn More About Custom Manufacturing
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              href="/blog/how-to-choose-a-custom-apparel-manufacturer-in-pakistan"
              className="block bg-gray-50 hover:bg-blue-50/50 border border-gray-200 hover:border-blue-200 rounded-xl p-5 transition-colors"
            >
              <p className="font-bold text-brand-dark text-sm mb-1">
                How to Choose a Custom Apparel Manufacturer in Pakistan
              </p>
              <p className="text-xs text-brand-slate">
                A vetting checklist for evaluating factories vs. agents.
              </p>
            </Link>
            <Link
              href="/blog/understanding-moqs-for-private-label-sportswear"
              className="block bg-gray-50 hover:bg-blue-50/50 border border-gray-200 hover:border-blue-200 rounded-xl p-5 transition-colors"
            >
              <p className="font-bold text-brand-dark text-sm mb-1">
                Understanding MOQs for Private Label Sportswear
              </p>
              <p className="text-xs text-brand-slate">
                Why minimum order quantities exist and how to work within them.
              </p>
            </Link>
            <Link
              href="/blog/oem-vs-odm-whats-the-difference"
              className="block bg-gray-50 hover:bg-blue-50/50 border border-gray-200 hover:border-blue-200 rounded-xl p-5 transition-colors"
            >
              <p className="font-bold text-brand-dark text-sm mb-1">
                OEM vs ODM: What&apos;s the Difference?
              </p>
              <p className="text-xs text-brand-slate">
                Which manufacturing model fits your brand.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}