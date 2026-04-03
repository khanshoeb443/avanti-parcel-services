const features = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
    title: "99.4% On-Time Guarantee",
    description: "We stand behind every delivery with our punctuality promise. Missed? We refund your delivery charges.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4z"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>
      </svg>
    ),
    title: "Live GPS Tracking",
    description: "Follow your parcel's journey in real time on a live map. Know exactly where your package is at every moment.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: "Insured Shipments",
    description: "Every parcel is automatically insured up to ₹5,000. Full-value coverage available on request.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
    title: "Dedicated Support Team",
    description: "Reach a real human 24/7 via call, chat, or email. No bots for critical queries.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/>
      </svg>
    ),
    title: "Business API Integration",
    description: "Plug our logistics directly into your e-commerce store, ERP, or warehouse management system.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
      </svg>
    ),
    title: "Transparent Pricing",
    description: "No hidden surcharges. Know the exact cost before booking with our upfront rate calculator.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-navy relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, #fff, #fff 1px, transparent 1px, transparent 30px)",
        }}
      />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-brand/15 blur-[80px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <div className="inline-flex items-center gap-2 bg-brand/15 border border-brand/30 text-brand px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-brand" />
              Why Avanti?
            </div>
            <h2
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight"
              style={{ fontFamily: "var(--font-sora)" }}
            >
              Built for speed,{" "}
              <br />
              <span className="text-gradient">driven by trust.</span>
            </h2>
            <p className="text-white/55 text-lg leading-relaxed mb-8">
              Over a decade of delivering smiles across India. Avanti Parcel Services was founded on one simple belief — every parcel is someone&apos;s priority.
            </p>

            {/* Mini stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { n: "12+", label: "Years of Service" },
                { n: "120+", label: "Countries Served" },
                { n: "8,000+", label: "Happy Businesses" },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                  <p className="font-display text-2xl font-bold text-brand" style={{ fontFamily: "var(--font-sora)" }}>
                    {stat.n}
                  </p>
                  <p className="text-white/50 text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <div
                key={f.title}
                className={`group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand/30 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 ${
                  i === 4 ? "sm:col-span-1" : ""
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-brand/20 group-hover:bg-brand flex items-center justify-center mb-4 transition-all duration-300">
                  {f.icon}
                </div>
                <h3
                  className="font-display text-white font-semibold text-sm mb-2"
                  style={{ fontFamily: "var(--font-sora)" }}
                >
                  {f.title}
                </h3>
                <p className="text-white/45 text-xs leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
