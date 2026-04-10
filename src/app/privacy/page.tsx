export default function PrivacyPolicy() {
  return (
    <main className="bg-white min-h-screen pb-20">
      {/* Header Section */}
      <div className="bg-[#0F172A] py-20 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
          Privacy Policy
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          How Helanza Ind. handles and protects your data.
        </p>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-6 mt-16 prose prose-slate">
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-brand-dark mb-4">
            1. Information Collection
          </h2>
          <p className="text-brand-slate leading-relaxed">
            We collect information you provide directly to us, such as when you
            request a quote via our contact form. This may include your name,
            email address, and company details.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-brand-dark mb-4">
            2. Use of Information
          </h2>
          <p className="text-brand-slate leading-relaxed">
            The information we collect is used solely to provide manufacturing
            services, process inquiries, and communicate regarding orders. We do
            not sell your data to third parties.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-brand-dark mb-4">
            3. Data Security
          </h2>
          <p className="text-brand-slate leading-relaxed">
            As a global exporter, we take the security of your business
            information seriously and implement industry-standard measures to
            protect it.
          </p>
        </section>
      </div>
    </main>
  );
}
