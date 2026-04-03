import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Track Shipment", href: "/track" },
  { label: "Services", href: "/#services" },
  { label: "About Us", href: "/#why-us" },
  { label: "Contact", href: "/contact" },
];

const services = [
  "Express Delivery",
  "Same-Day Courier",
  "International Shipping",
  "Bulk Freight",
  "Fragile Item Handling",
  "Reverse Logistics",
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      {/* Top ribbon */}
      <div className="bg-brand py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3
              className="text-white font-display text-2xl font-bold"
              style={{ fontFamily: "var(--font-sora)" }}
            >
              Ready to ship your parcel?
            </h3>
            <p className="text-white/80 mt-1 text-sm">
              Get started today — quick booking, real-time tracking.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/contact"
              className="px-6 py-3 bg-white text-brand font-semibold rounded-lg hover:bg-white/90 transition-all text-sm"
            >
              Book Now
            </Link>
            <Link
              href="/track"
              className="px-6 py-3 border border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-all text-sm"
            >
              Track Parcel
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-lg bg-brand flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <rect x="9" y="14" width="6" height="8" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="font-display font-bold text-xl" style={{ fontFamily: "var(--font-sora)" }}>
              Avanti <span className="text-brand">Parcel</span>
            </span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed mb-6">
            India&apos;s trusted logistics partner delivering speed, safety, and satisfaction to every doorstep since 2012.
          </p>
          <div className="flex gap-3">
            {["facebook", "twitter", "instagram", "linkedin"].map((s) => (
              <a
                key={s}
                href="#"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-brand transition-all flex items-center justify-center"
                aria-label={s}
              >
                <span className="text-xs uppercase font-bold text-white/70 hover:text-white">
                  {s[0].toUpperCase()}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
            Quick Links
          </h4>
          <ul className="space-y-3">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-white/60 hover:text-brand text-sm transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand/40 group-hover:bg-brand transition-colors" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
            Our Services
          </h4>
          <ul className="space-y-3">
            {services.map((s) => (
              <li key={s}>
                <span className="text-white/60 text-sm flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand/40" />
                  {s}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
            Contact Us
          </h4>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand/20 flex items-center justify-center shrink-0 mt-0.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2.5">
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <p className="text-white/90 text-sm font-medium">Head Office</p>
                <p className="text-white/50 text-sm mt-0.5">
                  14, Logistics Park, Andheri East,<br />Mumbai – 400093, MH
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand/20 flex items-center justify-center shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2.5">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.04 1.13 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
              </div>
              <div>
                <p className="text-white/90 text-sm font-medium">Phone</p>
                <a href="tel:+912299887766" className="text-white/50 hover:text-brand text-sm transition-colors">
                  +91 22 9988 7766
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand/20 flex items-center justify-center shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div>
                <p className="text-white/90 text-sm font-medium">Email</p>
                <a href="mailto:support@avantiparcel.com" className="text-white/50 hover:text-brand text-sm transition-colors">
                  support@avantiparcel.com
                </a>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} Avanti Parcel Services Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service", "Sitemap"].map((t) => (
              <a key={t} href="#" className="text-white/40 hover:text-brand text-xs transition-colors">
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
