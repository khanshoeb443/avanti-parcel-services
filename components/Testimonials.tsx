const testimonials = [
  {
    name: "Priya Sharma",
    role: "E-commerce Entrepreneur",
    city: "Mumbai",
    avatar: "PS",
    rating: 5,
    text: "Avanti Parcel has been our go-to courier partner since day one of our online store. Their pickup is always on time and the tracking dashboard keeps our customers informed. Zero complaints from our buyers about late deliveries!",
    color: "from-brand/20 to-orange-100/50",
  },
  {
    name: "Rajesh Nair",
    role: "Supply Chain Manager",
    city: "Pune",
    avatar: "RN",
    rating: 5,
    text: "For B2B bulk shipments, Avanti is unmatched. Their API integration with our warehouse system saved us hours of manual work every day. The rates are competitive and the account manager is always reachable.",
    color: "from-blue-100/60 to-sky-50",
  },
  {
    name: "Meenakshi Iyer",
    role: "Boutique Owner",
    city: "Chennai",
    avatar: "MI",
    rating: 5,
    text: "I ship handmade jewellery and was very worried about fragile parcels. Avanti's special packaging service is brilliant — not a single piece arrived damaged. Their customer care team is warm and helpful too.",
    color: "from-rose-100/60 to-pink-50",
  },
  {
    name: "Arjun Kapoor",
    role: "Import-Export Consultant",
    city: "Delhi",
    avatar: "AK",
    rating: 5,
    text: "International shipping used to be a nightmare until I found Avanti. They handle customs documentation so professionally that my shipments to the UAE and UK clear without a hitch. Highly recommended for global trade.",
    color: "from-emerald-100/60 to-green-50",
  },
  {
    name: "Sneha Kulkarni",
    role: "Healthcare Startup Founder",
    city: "Bangalore",
    avatar: "SK",
    rating: 5,
    text: "We needed a same-day medical supply delivery service and Avanti stepped up. They understand urgency like no other courier. Our hospitals receive supplies within hours of booking. Outstanding reliability.",
    color: "from-purple-100/60 to-violet-50",
  },
  {
    name: "Vikram Mehta",
    role: "Retail Chain Head",
    city: "Ahmedabad",
    avatar: "VM",
    rating: 4,
    text: "Managing returns across 40+ stores was chaotic before Avanti's reverse logistics solution. Now everything is automated and our refund cycle is down to 3 days. Their pricing is transparent and fair.",
    color: "from-amber-100/60 to-yellow-50",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill={s <= rating ? "#f97316" : "#e2e8f0"}>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-brand/10 text-brand px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-brand" />
            Customer Stories
          </div>
          <h2
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-navy mb-4"
            style={{ fontFamily: "var(--font-sora)" }}
          >
            Trusted by <span className="text-gradient">thousands</span> of<br />businesses & individuals
          </h2>
          <p className="text-navy/50 text-lg max-w-lg mx-auto">
            Real stories from real customers who rely on Avanti Parcel every single day.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`group bg-gradient-to-br ${t.color} border border-white rounded-2xl p-6 hover:shadow-xl hover:shadow-navy/5 transition-all duration-300 hover:-translate-y-1.5 ${
                i === 0 ? "lg:col-span-1" : ""
              }`}
            >
              {/* Quote icon */}
              <svg className="text-brand/30 mb-4" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1zm12 0c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>
              </svg>

              <p className="text-navy/70 text-sm leading-relaxed mb-6">{t.text}</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-navy/10">
                <div className="w-10 h-10 rounded-xl bg-brand text-white font-bold text-sm flex items-center justify-center shrink-0">
                  {t.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-navy text-sm" style={{ fontFamily: "var(--font-sora)" }}>
                    {t.name}
                  </p>
                  <p className="text-navy/45 text-xs truncate">
                    {t.role} · {t.city}
                  </p>
                </div>
                <StarRating rating={t.rating} />
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8">
          {[
            { label: "4.9/5 Rating", sub: "Google Reviews" },
            { label: "50,000+", sub: "Monthly Shipments" },
            { label: "#1 Rated", sub: "Logistics Partner 2024" },
            { label: "ISO 9001", sub: "Certified" },
          ].map((badge) => (
            <div key={badge.label} className="flex items-center gap-3 bg-white border border-navy/10 px-5 py-3 rounded-xl shadow-sm">
              <div className="w-2 h-8 rounded-full bg-brand" />
              <div>
                <p className="font-bold text-navy text-sm" style={{ fontFamily: "var(--font-sora)" }}>
                  {badge.label}
                </p>
                <p className="text-navy/45 text-xs">{badge.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
