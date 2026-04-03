"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const stats = [
  { value: "2M+", label: "Parcels Delivered" },
  { value: "500+", label: "Cities Served" },
  { value: "99.4%", label: "On-Time Rate" },
  { value: "24/7", label: "Support" },
];

export default function Hero() {
  const [trackingId, setTrackingId] = useState("");
  const router = useRouter();

  const handleTrack = () => {
    if (trackingId.trim()) {
      router.push(`/track?id=${encodeURIComponent(trackingId)}`);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-navy">
      {/* Background patterns */}
      <div className="absolute inset-0">
        {/* Diagonal stripes */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #fff, #fff 1px, transparent 1px, transparent 30px)",
          }}
        />
        {/* Orange glow */}
        <div className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full bg-brand/20 blur-[100px]" />
        <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] rounded-full bg-brand/10 blur-[80px]" />
        {/* Grid dots */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      {/* Floating parcels decoration */}
      <div className="absolute right-8 top-1/4 hidden xl:block animate-float">
        <div className="w-24 h-24 rounded-2xl bg-brand/20 border border-brand/30 backdrop-blur-sm flex items-center justify-center">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="1.5">
            <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
            <line x1="12" y1="22.08" x2="12" y2="12" />
          </svg>
        </div>
      </div>
      <div className="absolute right-20 top-1/3 hidden xl:block animate-float-delay" style={{animationDelay: "0.8s"}}>
        <div className="w-16 h-16 rounded-xl bg-white/10 border border-white/20 backdrop-blur-sm flex items-center justify-center">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
            <rect x="1" y="3" width="15" height="13" rx="1" />
            <path d="M16 8h4l3 3v5h-7V8z" />
            <circle cx="5.5" cy="18.5" r="2.5" />
            <circle cx="18.5" cy="18.5" r="2.5" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="animate-fade-up inline-flex items-center gap-2 bg-brand/15 border border-brand/30 text-brand px-4 py-1.5 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
            India&apos;s Fastest Growing Logistics Network
          </div>

          {/* Headline */}
          <h1
            className="animate-fade-up-delay-1 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6"
            style={{ fontFamily: "var(--font-sora)" }}
          >
            Fast, Reliable &<br />
            <span className="text-gradient">Secure Parcel</span>
            <br />Delivery
          </h1>

          <p className="animate-fade-up-delay-2 text-white/60 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
            From your doorstep to anywhere in India and beyond — we deliver your parcels with care, speed, and real-time visibility.
          </p>

          {/* CTA buttons */}
          <div className="animate-fade-up-delay-3 flex flex-wrap gap-4 mb-12">
            <Link
              href="/track"
              className="px-8 py-4 bg-brand text-white font-bold rounded-xl hover:bg-brand/90 transition-all duration-200 shadow-lg shadow-brand/40 hover:shadow-brand/60 hover:-translate-y-0.5 text-base flex items-center gap-2.5"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              Track Shipment
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 bg-white/10 border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition-all duration-200 text-base backdrop-blur-sm flex items-center gap-2.5"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
              Book Now
            </Link>
          </div>

          {/* Quick tracking */}
          <div className="animate-fade-up-delay-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 max-w-xl">
            <p className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-3">
              Quick Track
            </p>
            <div className="flex gap-3">
              <input
                type="text"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleTrack()}
                placeholder="Enter tracking number (e.g. AVP2024XXXXXX)"
                className="flex-1 bg-white/10 border border-white/20 text-white placeholder-white/40 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all"
              />
              <button
                onClick={handleTrack}
                className="px-5 py-3 bg-brand text-white font-semibold rounded-xl hover:bg-brand/90 transition-all duration-200 flex items-center gap-2 whitespace-nowrap text-sm"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                Track
              </button>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="animate-fade-up"
                style={{ animationDelay: `${0.5 + i * 0.1}s` }}
              >
                <p
                  className="font-display text-3xl md:text-4xl font-bold text-brand"
                  style={{ fontFamily: "var(--font-sora)" }}
                >
                  {stat.value}
                </p>
                <p className="text-white/50 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 30 Q360 60 720 30 Q1080 0 1440 30 L1440 60 L0 60 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
