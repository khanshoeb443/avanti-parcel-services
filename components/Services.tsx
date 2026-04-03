const services = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
      </svg>
    ),
    title: "Express Delivery",
    description: "Lightning-fast delivery within 24 hours across major cities. Your urgent parcels arrive before deadlines.",
    badge: "Most Popular",
    color: "text-brand",
    bg: "bg-brand/10",
    border: "border-brand/20",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    title: "Same-Day Courier",
    description: "Book by 10 AM and receive your package the same evening within the city limits. Guaranteed.",
    badge: "Fast",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
      </svg>
    ),
    title: "International Shipping",
    description: "Seamless cross-border delivery to 120+ countries with full customs clearance support.",
    badge: "Global",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
    title: "Bulk Freight",
    description: "Cost-effective solutions for bulk shipments and heavy cargo with dedicated fleet assignments.",
    badge: "B2B",
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-100",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: "Fragile Handling",
    description: "Specialized packaging and care protocols for delicate, breakable, or high-value shipments.",
    badge: "Secure",
    color: "text-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-100",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="1 4 1 10 7 10"/><polyline points="23 20 23 14 17 14"/><path d="M20.49 9A9 9 0 005.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 013.51 15"/>
      </svg>
    ),
    title: "Reverse Logistics",
    description: "Hassle-free return pickups with easy scheduling, real-time updates, and instant refund triggers.",
    badge: "Easy Returns",
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-100",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-brand/10 text-brand px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-brand" />
            What We Offer
          </div>
          <h2
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-navy mb-4"
            style={{ fontFamily: "var(--font-sora)" }}
          >
            Delivery Solutions for{" "}
            <span className="text-gradient">Every Need</span>
          </h2>
          <p className="text-navy/50 text-lg max-w-xl mx-auto leading-relaxed">
            From urgent same-day parcels to international freight — we have a tailored service for every shipment type.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`group p-7 rounded-2xl border ${service.border} bg-white hover:shadow-xl hover:shadow-navy/5 transition-all duration-300 hover:-translate-y-1.5 cursor-default`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Icon + badge */}
              <div className="flex items-start justify-between mb-5">
                <div className={`w-14 h-14 rounded-xl ${service.bg} ${service.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${service.bg} ${service.color}`}>
                  {service.badge}
                </span>
              </div>
              <h3
                className="font-display text-lg font-bold text-navy mb-2.5"
                style={{ fontFamily: "var(--font-sora)" }}
              >
                {service.title}
              </h3>
              <p className="text-navy/55 text-sm leading-relaxed">
                {service.description}
              </p>
              <div className={`mt-5 flex items-center gap-1.5 text-sm font-semibold ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                Learn more
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
