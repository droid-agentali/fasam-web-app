"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function AboutPage() {
  // Manufacturing Steps Data
  const steps = [
    {
      name: "Cutting",
      image: "/images/cutting.png",
      description: "Precision pattern cutting ensures exact sizing.",
    },
    {
      name: "Stitching",
      image: "/images/stitching.png",
      description: "Expert craftsmanship for durable sportswear.",
    },
    {
      name: "Quality",
      image: "/images/quality.png",
      description: "Rigorous multi-point inspection checks.",
    },
    {
      name: "Packing",
      image: "/images/packing.png",
      description: "Secure, clean, retail-ready packaging.",
    },
    {
      name: "Shipping",
      image: "/images/shipping.png",
      description: "Reliable global logistics from Sialkot.",
    },
  ];

  // 4 Testimonials Carousel Data
  const testimonials = [
    {
      text: "Helanza Ind.’s direct manufacturing approach changed everything for us. Quality is consistent, and Ali's personal oversight gives us absolute peace of mind.",
      name: "Mark S.",
    },
    {
      text: "Finding a real factory, not agents, in Sialkot was difficult until we met Helanza. Their attention to detail in custom private labeling is superb.",
      name: "Linnea J.",
    },
    {
      text: "Logistics from Pakistan are seamless. We received our Baseball kits faster than expected, and the sublimation quality is top-tier.",
      name: "Coach D.",
    },
    {
      text: "The flexible MOQs allowed our startup brand to launch. Ali personally guided us through sampling. Our gym hoodies are amazing.",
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

  // FAQs Data
  const faqs = [
    {
      q: "What is your Minimum Order Quantity (MOQ)?",
      a: "Our MOQs vary depending on the product type and customization required. Generally, for new private label collections, our MOQs start at 50-100 pieces per style/color. We aim to be flexible for growing brands.",
    },
    {
      q: "Do you offer complete Private Label services?",
      a: "Yes. We are a comprehensive OEM/ODM manufacturer. We handle everything from fabric sourcing, custom pattern making, and tech packs to manufacturing, woven labels, heat press logos, neck tags, and customized packaging.",
    },
    {
      q: "How do you handle sampling before bulk production?",
      a: "We provide initial prototypes based on your tech packs or reference samples. Sampling allows us to refine fit and details. Sampling fees are applicable but are usually half refundable upon placing a bulk production order that meets our specific volume criteria.",
    },
    {
      q: "What are your shipping and export logistics options from Sialkot?",
      a: "Being located in Sialkot, a major export hub, we have efficient logistics partners. We offer both competitive Air Freight (fast, via partners like DHL/FedEx) and Sea Freight (cost-effective for bulk) options depending on your urgency and volume.",
    },
  ];

  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <div className="w-full">
      {/* 2. MERGED COMBINED SECTION (Commitment + Personal Message with Your Image) */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative aspect-square w-full max-w-md mx-auto lg:max-w-none bg-gray-100 rounded-2xl overflow-hidden shadow-lg border-4 border-white"
          >
            <Image
              src="/images/ali-hassan-ceo.png"
              alt="Ali Hassan - Founder & Proprietor of Helanza Ind."
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
              className="object-cover"
              priority // Tells Next.js to load this image immediately
            />

            {/* Overlay Text */}
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6 text-white text-center z-10">
              <p className="font-bold text-xl text-white">Ali Hassan</p>
              <p className="text-white/90 font-medium text-sm">
                Founder & Proprietor
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-[#1F2937] mb-6 border-l-4 border-[#1E3A8A] pl-4">
              Your Genuine Manufacturing Partner
            </h2>
            <div className="space-y-4 text-[#475569] text-lg leading-relaxed">
              <p>
                "Hello, I'm Ali Hassan, Founder of Helanza Ind. I established
                this factory in Sialkot with one mission: to eliminate
                communication breakdowns and provide global brands a direct,
                honest manufacturing partnership.
              </p>
              <p>
                When you choose Helanza Ind., you choose to work{" "}
                <strong className="text-[#1F2937]">directly with me.</strong> I
                personally oversee every stage - from tech packs and initial
                prototypes to bulk production and logistics. This means direct
                accountability and a partner 100% invested in your success.
              </p>
              <p>
                We operate as a genuine OEM/ODM factory, supporting ambitious
                startups with flexible MOQs and managing large production runs
                for established brands. Critically, we maintain strict
                non-disclosure agreements (NDAs) because protecting your
                confidentiality is foundational to our relationship."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. PROCESS SECTION (Responsive: 1 col on mobile, 5 on desktop) */}
      <section className="py-20 bg-gray-50 border-y border-gray-200">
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
            {steps.map((step, index) => (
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
                  alt={step.name}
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
          backgroundImage: `linear-gradient(to right, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.7)), url('/images/gym-background.jpg')`,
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
                        “{t.text}”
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
                className={`h-3 w-10 rounded-full transition-colors ${
                  currentTestimonial === idx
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
          <div className="grid grid-cols-1 gap-12">
            <div className="lg:col-span-1">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mb-4 border-l-4 border-[#1E3A8A] pl-4">
                Manufacturing FAQ
              </h2>
            </div>

            <div className="lg:col-span-2 space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() =>
                      setActiveFaq(activeFaq === index ? null : index)
                    }
                    className="w-full flex justify-between items-center p-6 text-left"
                  >
                    <span className="font-bold text-lg text-[#1F2937] pr-4">
                      {faq.q}
                    </span>
                    <span
                      className={`text-[#1E3A8A] font-bold text-3xl transition-transform ${activeFaq === index ? "rotate-180" : ""}`}
                    >
                      <svg
                        width="18"
                        height="11"
                        viewBox="0 0 18 11"
                        fill="none"
                      >
                        <path
                          d="M1 1L9 9L17 1"
                          stroke="currentColor"
                          strokeWidth="2"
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
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-0 border-t border-gray-50 text-[#475569] leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
