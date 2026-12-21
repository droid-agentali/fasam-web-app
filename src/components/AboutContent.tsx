"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { manufacturingSteps } from "@/data/manufacturing-steps";
export default function AboutContent({ lastUpdated }: { lastUpdated: string }) {
  const testimonials = [
    {
      quote:
        "Fasam International's direct manufacturing approach changed everything for us. Quality is consistent, and our apparel production runs smoothly from prototype to global delivery.",
      name: "Mark S.",
      role: "Private Label Brand",
    },
    {
      quote:
        "Finding a real apparel manufacturing factory in Sialkot was critical for our brand. Fasam's attention to detail in OEM cut-and-sew and private labeling is superb.",
      name: "Linnea J.",
      role: "International Buyer",
    },
    {
      quote:
        "Logistics from Pakistan are seamless. We received our baseball kits faster than expected, and the sublimation quality is top-tier.",
      name: "Coach D.",
      role: "Team Program Director",
    },
    {
      quote:
        "Their flexible MOQs allowed our brand to launch effortlessly. In-house sampling and precision stitching made our gym hoodies stand out.",
      name: "Briony F.",
      role: "Fitness Brand Founder",
    },
  ];

  const capabilities = [
    {
      number: "01",
      title: "Direct factory access",
      description:
        "Speak directly with the production team responsible for your fit, fabric, packaging, and delivery milestones.",
      icon: "M3 21V7l9-4 9 4v14M7 21v-8h10v8M7 9h.01M12 9h.01M17 9h.01",
    },
    {
      number: "02",
      title: "Flexible low MOQs",
      description:
        "Launch selective drops and new private-label collections with practical starting quantities of 30 pieces.",
      icon: "M13 2L3 14h8l-1 8 11-12h-8l0-8z",
    },
    {
      number: "03",
      title: "Complete in-house execution",
      description:
        "Pattern work, cutting, sewing, embroidery, sublimation, finishing, and packing are managed under one roof.",
      icon: "M12 20l9-5-9-5-9 5 9 5zM3 15v4l9 5 9-5v-4M12 10V2m0 0l4 4m-4-4L8 6",
    },
    {
      number: "04",
      title: "Quality and design protection",
      description:
        "Multi-stage inspections and NDA-led communication help protect fit consistency, construction quality, and proprietary artwork.",
      icon: "M12 22l7-3V5l-7-3-7 3v14l7 3zm-3-10l2 2 4-5",
    },
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentTestimonial((current) => (current + 1) % testimonials.length);
    }, 7000);

    return () => window.clearInterval(timer);
  }, [testimonials.length]);

  const updatedLabel = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
  }).format(new Date(`${lastUpdated}T12:00:00`));

  return (
    <main className="overflow-hidden bg-black text-white">
      {/* Hero */}
      <section className="relative border-b border-white/10 bg-[#111111]">
        <div className="absolute inset-0 opacity-30" aria-hidden="true">
          <div className="absolute right-[-12rem] top-[-18rem] h-[34rem] w-[34rem] rounded-full border-[80px] border-white/[0.025]" />
          <div className="absolute bottom-[-16rem] left-[-10rem] h-[28rem] w-[28rem] rounded-full border-[56px] border-brand-navy/[0.08]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-12 lg:min-h-[90vh] lg:flex lg:items-center lg:px-8 lg:py-14">
          <div className="grid w-full items-center gap-8 lg:grid-cols-[1.16fr_.84fr] lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              <div className="mb-7 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-brand-navy/50 px-4 py-2 text-[11px] font-black uppercase tracking-[0.18em] text-brand-navy">
                  <span className="h-2 w-2 rounded-full bg-brand-navy" />
                  Sialkot, Pakistan
                </span>
                <Link
                  href="https://fasaminternational.m.trustpass.alibaba.com/?wx_navbar_transparent=true&wx_screen_direc=portrait&_aplus_page_enable=true&tracelog=sellerapp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#f90]/40 bg-[#f90]/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.14em] text-[#ffb84d] transition-colors hover:border-[#f90] hover:bg-[#f90]/20"
                  aria-label="Visit Fasam International on Alibaba"
                >
                  <span className="relative h-5 w-5 shrink-0 overflow-hidden rounded-[6px]">
                    <Image
                      src="/images/alibaba-official-icon.png"
                      alt=""
                      fill
                      sizes="20px"
                      className="object-cover"
                    />
                  </span>
                  Alibaba Basic Plus Account
                </Link>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-gray-400">
                  Factory profile · {updatedLabel}
                </span>
              </div>

              <h1 className="max-w-3xl text-[clamp(2.55rem,5.4vw,4.85rem)] font-black leading-[0.9] tracking-[-0.055em] text-white">
                Your vision.
                <span className="block text-brand-navy">Precisely made.</span>
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-6 text-gray-300 sm:text-base sm:leading-7">
                Fasam International brings labels, teams, and growing brands closer to
                their ideal garment—from the first approved pattern to the final export.
                Our approach stays personal, practical, and built around your requirements.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-brand-navy px-7 text-sm font-black text-white transition-colors hover:bg-white hover:text-black"
                >
                  Request a factory quote
                  <span aria-hidden="true">→</span>
                </Link>
                <a
                  href="#manufacturing-flow"
                  className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/20 px-7 text-sm font-black text-white transition-colors hover:border-brand-navy hover:text-brand-navy"
                >
                  Explore our process
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="relative"
            >
              <div className="relative mx-auto aspect-[4/3] w-full max-w-[620px] overflow-hidden rounded-[32px] border border-white/10 bg-[#343C46] sm:aspect-[5/4] lg:aspect-[5/4]">
                <Image
                  src="/images/factory-hero.jpg"
                  alt="Fasam International sewing line in Sialkot"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />

                <div className="absolute bottom-5 left-5 right-5 hidden rounded-[24px] border border-white/10 bg-black/75 p-5 backdrop-blur-md sm:block sm:bottom-6 sm:left-6 sm:right-6">
                  <div className="flex items-end justify-between gap-5">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-navy">
                        Production model
                      </p>
                      <p className="mt-2 text-xl font-black text-white">
                        Direct OEM / ODM
                      </p>
                    </div>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-xl text-black">
                      ↗
                    </span>
                  </div>
                </div>
              </div>

              <div className="absolute -left-3 -top-3 hidden rounded-[20px] border border-white/10 bg-[#343C46] px-5 py-4 shadow-2xl sm:block lg:-left-8">
                <p className="text-2xl font-black text-white">30</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-gray-300">
                  starter MOQ
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Positioning statement */}
      <section className="border-b border-white/10 bg-black">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-[.34fr_1.66fr] md:py-18 lg:px-8">
          <div className="flex flex-col justify-between border-l border-brand-navy/50 pl-5">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-brand-navy">
              Built in Sialkot
            </p>
            <p className="mt-5 hidden max-w-[190px] text-sm leading-6 text-gray-400 md:block">
              Development, production, and export support shaped for your next collection.
            </p>
          </div>
          <p className="max-w-4xl text-2xl font-bold leading-snug text-white sm:text-3xl md:text-3xl">
            Whether you arrive with a physical sample or a complete production pack,
            we turn the brief into a clear approval process and a repeatable production plan.
          </p>
        </div>
      </section>

      {/* Metrics strip */}
      <section className="border-b border-white/10 bg-[#111111]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            ["30", "pieces per style"],
            ["7–10", "sample days"],
            ["3–5", "air shipping days"],
            ["100%", "made to spec"],
          ].map(([value, label], index) => (
            <div
              key={label}
              className={[
                "min-h-36 flex flex-col justify-center px-5 py-8 sm:min-h-44 sm:px-8 sm:py-10",
                index % 2 === 0 ? "border-r border-white/10" : "",
                index < 2 ? "border-b border-white/10" : "",
                index > 1 ? "sm:border-b-0" : "",
                "lg:border-b-0",
                index > 0 ? "lg:border-l lg:border-white/10" : "",
              ].join(" ")}
            >
              <p className="text-3xl font-black text-white sm:text-4xl">{value}</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-gray-400">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-black py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-brand-navy">
                How we work
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl font-black leading-none tracking-tight text-white sm:text-4xl">
                Built to keep your project moving.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-gray-300 sm:text-base">
              Clear responsibilities, direct conversations, and one connected
              production team from development to dispatch.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
            {[
              capabilities[0],
              capabilities[1],
              capabilities[2],
              capabilities[3],
            ].map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`min-h-[260px] rounded-[28px] border border-white/10 bg-[#343C46] p-6 sm:p-8 ${
                  index === 0 || index === 3
                    ? "lg:col-span-7"
                    : "lg:col-span-5"
                }`}
              >
                <div className="flex h-full flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-black/20">
                      <svg
                        className="h-6 w-6 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.7"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                      </svg>
                    </span>
                    <span className="text-xs font-black text-gray-400">{item.number}</span>
                  </div>
                  <div className="mt-14">
                    <h3 className="text-2xl font-black text-white">{item.title}</h3>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-gray-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing process */}
      <section
        id="manufacturing-flow"
        className="border-y border-white/10 bg-[#111111] py-16 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-brand-navy">
                Production flow
              </p>
              <h2 className="mt-3 text-3xl font-black leading-none text-white sm:text-4xl">
                Five steps. One standard.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-gray-300">
              Every stage is connected through practical approvals and documented
              quality checks.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {manufacturingSteps.map((step, index) => (
              <motion.article
                key={step.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group overflow-hidden rounded-[24px] border border-white/10 bg-[#343C46]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={step.image}
                    alt={`${step.name} process`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
                  <span className="absolute bottom-4 left-4 text-xs font-black text-brand-navy">
                    0{index + 1}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-black text-white">{step.name}</h3>
                  <p className="mt-2 text-sm leading-5 text-gray-300">
                    {step.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="bg-black py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-brand-navy">
                Client perspective
              </p>
              <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
                Partnership, from the first sample.
              </h2>
            </div>
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Show testimonial ${index + 1}`}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`h-2.5 rounded-full transition-all ${
                    currentTestimonial === index
                      ? "w-10 bg-brand-navy"
                      : "w-2.5 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={currentTestimonial}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="grid min-h-[300px] overflow-hidden rounded-[32px] border border-white/10 bg-[#343C46] md:grid-cols-[.72fr_1.28fr]"
            >
              <div className="flex flex-col justify-between border-b border-white/10 p-7 md:border-b-0 md:border-r md:p-9">
                <span className="text-6xl font-black leading-none text-brand-navy">“</span>
                <div>
                  <p className="text-xl font-black text-white">
                    {testimonials[currentTestimonial].name}
                  </p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-gray-400">
                    {testimonials[currentTestimonial].role}
                  </p>
                </div>
              </div>
              <div className="flex items-center p-7 md:p-10">
                <blockquote className="text-2xl font-bold leading-[1.35] text-white sm:text-3xl">
                  {testimonials[currentTestimonial].quote}
                </blockquote>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </section>


      {/* Final CTA */}
      <section className="bg-black py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[32px] border border-brand-navy/40 bg-brand-navy px-6 py-12 sm:px-10 md:px-14 md:py-16">
            <div
              className="absolute right-[-7rem] top-[-10rem] h-80 w-80 rounded-full border-[42px] border-white/10"
              aria-hidden="true"
            />
            <div className="relative max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-white/75">
                Start a conversation
              </p>
              <h2 className="mt-4 text-4xl font-black leading-[0.98] text-white sm:text-5xl">
                Have a garment in mind?
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
                Share your reference garment, artwork, sizing plan, or product idea.
                We will help you define the next clear step.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex min-h-14 items-center gap-3 rounded-full bg-white px-7 text-sm font-black text-black transition-colors hover:bg-black hover:text-white"
              >
                Discuss your project
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
