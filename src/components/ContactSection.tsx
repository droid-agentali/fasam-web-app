"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";

function ContactFormFields({
  headingLevel = "h2",
  initialItemCode = "",
}: {
  headingLevel?: "h1" | "h2";
  initialItemCode?: string;
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    _gotcha: "",
    details: initialItemCode
      ? `Hi Ali, I am interested in getting a custom manufacturing quote for item: ${initialItemCode}.\n\nPlease let me know the MOQ and pricing details.`
      : "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData._gotcha) {
      // Silent discard for spam bots
      setFormData({ name: "", email: "", company: "", _gotcha: "", details: "" });
      alert("Success! Your inquiry has been sent to Fasam International");
      return;
    }

    const formEndpoint = `https://formspree.io/f/xoewkkbd`;

    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Success! Your inquiry has been sent to Fasam International");
        setFormData({ name: "", email: "", company: "", _gotcha: "", details: "" });
      } else {
        alert(
          "Oops! There was a problem submitting your form. Please try again.",
        );
      }
    } catch {
      alert("Oops! Network error. Please check your connection and try again.");
    }
  };

  return (
    <section
      id="contact"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[.85fr_1.15fr] gap-6 lg:gap-10">
        <div className="flex flex-col justify-center">
          {headingLevel === "h1" ? (
            <h1 className="text-4xl md:text-5xl font-extrabold text-brand-navy mb-4">
              Let&apos;s Build Your Next Collection
            </h1>
          ) : (
            <h2 className="text-4xl md:text-5xl font-extrabold text-brand-navy mb-4">
              Let&apos;s Build Your Next Collection
            </h2>
          )}
          <p className="text-white text-lg mb-10">
            Ready to turn your concepts into high-quality apparel? Fill out the
            form or contact us directly. Our expert team in Sialkot is ready to
            assist you.
          </p>

          <div className="space-y-6 mb-10 text-lg">
            <p className="font-bold text-white flex items-center gap-3">
              Email:{" "}
              <a
                href="mailto:info@fasaminternational.com"
                className="font-normal text-gray-300 hover:text-brand-navy transition-colors"
              >
                info@fasaminternational.com
              </a>
            </p>
            <p className="font-bold text-white flex items-center gap-3">
              WhatsApp:{" "}
              <span className="font-normal text-gray-300">
                +92-3229899003
              </span>
            </p>
          </div>

          <div>
            <h3 className="font-bold text-brand-navy text-lg mb-2">
              Our Location
            </h3>
            <p className="text-gray-300 mb-4">
              Taj Mazil, Bajwa Street, Shahab Pura, Sialkot, Pakistan
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=32.49063864680973,74.52548794631943"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block h-64 w-full overflow-hidden rounded-xl border border-white/10 bg-[#343C46] shadow-sm"
              aria-label="Open Fasam International location in Google Maps"
            >
              <Image
                src="/images/factory-hero.jpg"
                alt="Fasam International manufacturing facility in Sialkot"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/10" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-brand-navy">
                    Manufacturing in Sialkot
                  </p>
                  <p className="mt-1 text-base font-black text-white">
                    Fasam International
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-navy px-4 py-2 text-xs font-black text-white transition-colors group-hover:bg-white group-hover:text-black">
                  View Map
                  <span aria-hidden="true">↗</span>
                </span>
              </div>
            </a>
          </div>
        </div>

        <div>
          <div className="bg-[#343C46] p-6 sm:p-8 md:p-10 rounded-[28px] border border-white/10 h-full">
            <div className="mb-8">
              <span className="text-xs font-black uppercase tracking-[0.22em] text-brand-navy">Project request</span>
              <h3 className="mt-2 text-2xl md:text-3xl font-black text-white">
                Quick inquiry
              </h3>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Honeypot field for bot anti-spam protection */}
              <input
                type="text"
                name="_gotcha"
                value={formData._gotcha}
                onChange={handleChange}
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
              />
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-white/10 focus:ring-2 focus:ring-brand-navy outline-none bg-[#4B5460] text-white placeholder:text-gray-300"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-white/10 focus:ring-2 focus:ring-brand-navy outline-none bg-[#4B5460] text-white placeholder:text-gray-300"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label
                  htmlFor="company"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Company Name
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-white/10 focus:ring-2 focus:ring-brand-navy outline-none bg-[#4B5460] text-white placeholder:text-gray-300"
                  placeholder="ABC Apparel Co."
                />
              </div>
              <div>
                <label
                  htmlFor="details"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Project Details
                </label>
                <textarea
                  id="details"
                  name="details"
                  value={formData.details}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-white/10 focus:ring-2 focus:ring-brand-navy outline-none bg-[#4B5460] text-white placeholder:text-gray-300 resize-none"
                  placeholder="I'm interested in custom tracksuits..."
                ></textarea>
              </div>
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-brand-navy text-white font-black text-base hover:bg-white hover:text-black transition-colors"
                >
                  Send Inquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// Only the /contact page needs the ?item= prefill, and only that call site
// pays for useSearchParams' Suspense requirement. Reading it unconditionally
// here previously made Next.js freeze the Suspense fallback into the
// homepage's static build output instead of the real section.
function ContactFormWithItemParam({
  headingLevel,
}: {
  headingLevel?: "h1" | "h2";
}) {
  const searchParams = useSearchParams();
  const itemCode = searchParams.get("item") || "";
  return (
    <ContactFormFields headingLevel={headingLevel} initialItemCode={itemCode} />
  );
}

export default function ContactSection({
  headingLevel = "h2",
  readItemFromUrl = false,
}: {
  headingLevel?: "h1" | "h2";
  readItemFromUrl?: boolean;
}) {
  if (readItemFromUrl) {
    return (
      <Suspense
        fallback={
          <div className="py-20 text-center">Loading contact form...</div>
        }
      >
        <ContactFormWithItemParam headingLevel={headingLevel} />
      </Suspense>
    );
  }

  return <ContactFormFields headingLevel={headingLevel} />;
}
