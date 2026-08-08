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

  // Industrial Feature USPs — ordered by step-by-step operational manufacturing sequence (01 -> 06)
  const uspList = [
    {
      step: "Step 01",
      title: "Direct OEM Factory",
      badge: "Direct Contact",
      desc: "Direct access to our Sialkot production floor, master tailors & supervisors.",
      accent: "from-blue-500/10 via-indigo-500/5 to-transparent",
      badgeColor: "bg-blue-100 text-[#1E3A8A] border-blue-200",
      iconBg: "bg-[#1E3A8A] text-white shadow-blue-900/30",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h4m-4 0V11m0 0h4m-4 0H7" />
        </svg>
      ),
    },
    {
      step: "Step 02",
      title: "Private Label NDA",
      badge: "IP Protected",
      desc: "Strict Non-Disclosure Agreements safeguarding tech packs & brand secrecy.",
      accent: "from-slate-500/10 via-gray-500/5 to-transparent",
      badgeColor: "bg-slate-100 text-slate-800 border-slate-200",
      iconBg: "bg-slate-800 text-white shadow-slate-800/30",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
    },
    {
      step: "Step 03",
      title: "Low MOQ Support",
      badge: "15 Pcs Start",
      desc: "Accessible minimum order quantities built for growing apparel brands.",
      accent: "from-amber-500/10 via-orange-500/5 to-transparent",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
      iconBg: "bg-amber-500 text-white shadow-amber-500/30",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      step: "Step 04",
      title: "In-House Production",
      badge: "Full Spectrum",
      desc: "Tech packs, color grading, cut-and-sew, and digital sublimation.",
      accent: "from-purple-500/10 via-indigo-500/5 to-transparent",
      badgeColor: "bg-purple-100 text-purple-800 border-purple-200",
      iconBg: "bg-purple-600 text-white shadow-purple-500/30",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
    },
    {
      step: "Step 05",
      title: "Quality Assurance",
      badge: "4-Stage QC",
      desc: "Strict inspection across fabric intake, cut, sew line & final packing.",
      accent: "from-emerald-500/10 via-teal-500/5 to-transparent",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
      iconBg: "bg-emerald-600 text-white shadow-emerald-500/30",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      step: "Step 06",
      title: "Global Freight",
      badge: "Air & Ocean",
      desc: "Tracked door-to-door shipping to USA, UK, EU, Canada & Australia.",
      accent: "from-sky-500/10 via-cyan-500/5 to-transparent",
      badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
      iconBg: "bg-sky-600 text-white shadow-sky-500/30",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h1.5a2.5 2.5 0 002.5-2.5V14m-3 7c9 0 9-9 9-9" />
        </svg>
      ),
    },
  ];

  const trustCategories = [
    "Sportswear",
    "Team Uniforms",
    "Gym Apparel",
    "Streetwear",
    "Corporate Wear",
    "Private Label",
  ];

  return (
    <div className="w-full">
      {/* 1. FACTORY HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-blue-50/30 to-white pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-gray-200/80">
        <div className="absolute inset-0 opacity-40 pointer-events-none bg-[radial-[#1E3A8A]_1px,transparent_1px] [background-size:24px_24px]"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start pb-16 border-b border-gray-200">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 flex flex-col items-start text-left"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/90 border border-blue-200 text-[#1E3A8A] text-xs sm:text-sm font-semibold tracking-wide uppercase mb-6 shadow-xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1E3A8A]"></span>
                </span>
                🏭 Direct OEM & ODM Apparel Manufacturer • Sialkot, Pakistan
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1F2937] tracking-tight leading-[1.15] mb-6">
                Custom Sportswear Manufacturing,{" "}
                <span className="bg-gradient-to-r from-[#1E3A8A] via-blue-700 to-[#1E3A8A] bg-clip-text text-transparent block sm:inline">
                  Built for Growing Brands.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed mb-8 max-w-xl">
                Every order - from first sample to final shipment - is managed in-house, so you get one accountable manufacturing partner instead of a chain of subcontractors and agents.
              </p>

              <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
                <a
                  href="#manufacturing-flow"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-base font-bold text-white bg-[#1E3A8A] hover:bg-blue-900 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 group"
                >
                  <span>Explore Our Process</span>
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </a>

                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-base font-bold text-[#1E3A8A] bg-white border-2 border-blue-200 hover:border-[#1E3A8A] hover:bg-blue-50/50 rounded-xl transition-all duration-200 shadow-xs transform hover:-translate-y-0.5"
                >
                  Get Factory Quote
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-6 relative w-full"
            >
              <div className="relative aspect-[16/10] sm:aspect-[16/10] lg:aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 group">
                <Image
                  src="/images/factory-hero.jpg"
                  alt="Helanza Ind. Custom Sportswear Sewing Line & Factory Floor Sialkot"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 pointer-events-none"></div>

                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-lg border border-white/40 flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-xs font-bold text-[#1F2937]">Direct OEM/ODM Factory</span>
                </div>

                <div className="absolute bottom-4 left-4 bg-[#1F2937]/90 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-lg border border-white/20 text-white flex items-center space-x-3">
                  <div className="p-1.5 bg-[#1E3A8A] rounded-lg">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">4-Stage Quality Assured</p>
                    <p className="text-[10px] text-gray-300">Sampling, Cut-Sew & Packing</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 2. WHO IS HELANZA IND. — direct-answer AEO block */}
          <section className="pt-16 border-gray-200">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937] mb-5">
                Who Is Helanza Ind.?
              </h2>
              <p className="text-lg text-[#475569] leading-relaxed">
                Helanza Ind. is a direct OEM/ODM apparel manufacturer based in
                Sialkot, Pakistan - the country&apos;s dedicated hub for
                sportswear and sporting goods production. We specialize in
                custom sportswear, team uniforms, gym apparel, and private
                label clothing, handled entirely in-house: tech pack
                development, pattern cutting, cut-and-sew production, 4-stage
                quality control, and export logistics, all under one roof. We
                work with brands, teams, gyms, and wholesalers ordering from as
                low as 15-30 pieces per design, scaling up as your volume
                grows. Browse our{" "}
                <Link
                  href="/products"
                  className="text-brand-navy font-semibold underline hover:no-underline"
                >
                  product catalog
                </Link>{" "}
                or read our guide to{" "}
                <Link
                  href="/blog/oem-vs-odm-whats-the-difference"
                  className="text-brand-navy font-semibold underline hover:no-underline"
                >
                  OEM vs ODM manufacturing
                </Link>{" "}
                to see which route fits your brand.
              </p>
            </div>
          </section>

          {/* Sleek Capabilities Banner Bar */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 bg-gradient-to-r from-slate-900 via-[#1E3A8A] to-slate-900 rounded-2xl p-5 shadow-xl text-white flex flex-col sm:flex-row items-center justify-between gap-4 border border-white/10"
          >
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse shrink-0"></div>
              <p className="text-xs sm:text-sm font-bold tracking-wide uppercase text-white/90">
                OEM/ODM Production Lines Active For:
              </p>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-2">
              {trustCategories.map((cat) => (
                <span
                  key={cat}
                  className="px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold backdrop-blur-xs transition-colors cursor-default"
                >
                  {cat}
                </span>
              ))}
            </div>
          </motion.div>

          {/* 6 Interactive Sequential Manufacturing Cards */}
          <div className="mt-16 pt-16 border-t border-gray-200/80">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#1E3A8A] flex items-center gap-2">
                <span className="h-1.5 w-6 bg-[#1E3A8A] rounded-full"></span>
                Sequential Manufacturing Workflow & Capabilities
              </span>
              <span className="text-xs text-[#475569] font-medium hidden sm:inline">
                Step 01 to 06 • Direct Sialkot Factory Operations
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
              {uspList.map((usp, idx) => (
                <motion.div
                  key={usp.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.08 * idx }}
                  className="relative overflow-hidden bg-white rounded-2xl p-4 border border-gray-200/90 shadow-xs hover:shadow-xl hover:border-blue-400 hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
                >
                  {/* Subtle background gradient glow on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${usp.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}></div>

                  <div className="relative z-10">
                    {/* Header Row: Step Badge & Pill Tag */}
                    <div className="flex items-center justify-between mb-3">
                      <div className={`p-2.5 rounded-xl ${usp.iconBg} shadow-sm group-hover:scale-110 transition-transform duration-300 shrink-0`}>
                        {usp.icon}
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${usp.badgeColor}`}>
                        {usp.badge}
                      </span>
                    </div>

                    {/* Step Number Tag */}
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#1E3A8A]/70 mb-0.5">
                      {usp.step}
                    </p>

                    {/* Title */}
                    <h3 className="font-extrabold text-sm text-[#1F2937] mb-1.5 group-hover:text-[#1E3A8A] transition-colors leading-tight">
                      {usp.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-[#475569] leading-relaxed">
                      {usp.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROCESS SECTION (Responsive: 1 col on mobile, 5 on desktop) */}
      <section id="manufacturing-flow" className="py-20 bg-gray-50 border-y border-gray-200">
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
                className="bg-transparent rounded-xl overflow-hidden flex flex-col group relative h-64 border border-gray-100 shadow-sm"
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

      {/* 4. TESTIMONIALS CAROUSEL SECTION (Fixed mobile overlapping dots) */}
      <section
        className="py-24 w-full bg-[#1E3A8A]"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.7)), url('/images/fitness.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        {/* Removed relative and min-height here so it flows naturally */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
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
                      className={`bg-white/10 p-8 rounded-2xl border border-white/20 shadow-lg backdrop-blur-sm flex-col items-center text-center ${offset === 1 ? "hidden md:flex" : "flex"}`}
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

          {/* Slide Indicators - Now using normal flow (mt-12) instead of absolute positioning */}
          <div className="flex justify-center space-x-3 mt-12 w-full z-10">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentTestimonial(idx)}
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
              className="block bg-gray-50 hover:bg-blue-50 border border-gray-100 hover:border-blue-200 rounded-xl p-5 transition-colors"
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
              className="block bg-gray-50 hover:bg-blue-50 border border-gray-100 hover:border-blue-200 rounded-xl p-5 transition-colors"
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
              className="block bg-gray-50 hover:bg-blue-50 border border-gray-100 hover:border-blue-200 rounded-xl p-5 transition-colors"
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