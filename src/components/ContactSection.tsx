"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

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

    const formId = process.env.NEXT_PUBLIC_FORMSPREE_KEY || "mdardybv";
    const formEndpoint = `https://formspree.io/f/${formId}`;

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
                +92-346-6818926
              </span>
            </p>
          </div>

          <div>
            <h3 className="font-bold text-brand-navy text-lg mb-2">
              Our Location
            </h3>
            <p className="text-gray-300 mb-4">
              Abdullah Street, Mohalla Fateh Garh, Sialkot, Pakistan
            </p>
            <div className="w-full h-64 rounded-xl overflow-hidden border border-gray-200 shadow-sm">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3365.800718360069!2d74.51786609999999!3d32.4780216!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391eeba535d58c3f%3A0x782b156c4fc0d663!2sFasam%20Ind.!5e0!3m2!1sen!2s!4v1775851018305!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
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
