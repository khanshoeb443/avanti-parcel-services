"use client";
import { useState } from "react";

const offices = [
  {
    city: "Mumbai (HQ)",
    address: "14, Logistics Park, Andheri East, Mumbai – 400093, Maharashtra",
    phone: "+91 22 9988 7766",
    email: "support@avantiparcel.com",
    hours: "Mon–Sat: 8:00 AM – 9:00 PM",
  },
  {
    city: "Delhi Branch",
    address: "Plot 7, Industrial Area Phase II, Okhla, New Delhi – 110020",
    phone: "+91 11 4455 6677",
    email: "delhi@avantiparcel.com",
    hours: "Mon–Sat: 8:00 AM – 8:00 PM",
  },
  {
    city: "Bangalore Branch",
    address: "22, Whitefield Main Road, Mahadevapura, Bangalore – 560048",
    phone: "+91 80 2233 4455",
    email: "bangalore@avantiparcel.com",
    hours: "Mon–Sat: 9:00 AM – 8:00 PM",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", subject: "", message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1800);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      {/* Hero */}
      <div className="bg-navy py-16 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "repeating-linear-gradient(45deg, #fff, #fff 1px, transparent 1px, transparent 30px)" }}
        />
        <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-brand/20 blur-[80px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-brand/15 border border-brand/30 text-brand px-4 py-1.5 rounded-full text-sm font-semibold mb-5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            Get In Touch
          </div>
          <h1
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-sora)" }}
          >
            We&apos;re Here to <span className="text-gradient">Help You</span>
          </h1>
          <p className="text-white/55 text-lg max-w-xl mx-auto">
            Questions, booking requests, bulk enquiries, or just a hello — our team is always ready.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left: Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-xl shadow-navy/5 border border-navy/5 p-8">
              <h2
                className="font-display text-2xl font-bold text-navy mb-2"
                style={{ fontFamily: "var(--font-sora)" }}
              >
                Send Us a Message
              </h2>
              <p className="text-navy/50 text-sm mb-8">
                We typically respond within 2–4 business hours.
              </p>

              {status === "sent" ? (
                <div className="flex flex-col items-center text-center py-10">
                  <div className="w-20 h-20 rounded-2xl bg-emerald-50 flex items-center justify-center mb-5">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5">
                      <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                      <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                  </div>
                  <h3
                    className="font-bold text-navy text-xl mb-2"
                    style={{ fontFamily: "var(--font-sora)" }}
                  >
                    Message Sent!
                  </h3>
                  <p className="text-navy/50 text-sm max-w-xs">
                    Thanks, {form.name.split(" ")[0]}! Our team will be in touch with you at{" "}
                    <span className="text-brand font-medium">{form.email}</span> shortly.
                  </p>
                  <button
                    onClick={() => { setStatus("idle"); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}
                    className="mt-6 px-6 py-2.5 bg-brand text-white font-semibold rounded-xl text-sm hover:bg-brand/90 transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name + Email */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">
                        Full Name <span className="text-brand">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Rahul Verma"
                        className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy placeholder-navy/30 focus:border-brand transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">
                        Email Address <span className="text-brand">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="rahul@example.com"
                        className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy placeholder-navy/30 focus:border-brand transition-all"
                      />
                    </div>
                  </div>

                  {/* Phone + Subject */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">
                        Phone Number
                      </label>
                      <div className="flex">
                        <span className="inline-flex items-center px-3 bg-gray-50 border border-r-0 border-navy/15 rounded-l-xl text-navy/50 text-sm">
                          +91
                        </span>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="98765 43210"
                          className="flex-1 border border-navy/15 rounded-r-xl px-4 py-3 text-sm text-navy placeholder-navy/30 focus:border-brand transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">
                        Subject
                      </label>
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:border-brand transition-all bg-white appearance-none"
                      >
                        <option value="">Select a topic</option>
                        <option value="tracking">Shipment Tracking Help</option>
                        <option value="booking">Book a Delivery</option>
                        <option value="bulk">Bulk / Business Enquiry</option>
                        <option value="complaint">Complaint / Feedback</option>
                        <option value="pricing">Pricing & Rates</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-2">
                      Your Message <span className="text-brand">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us how we can help you..."
                      className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy placeholder-navy/30 focus:border-brand transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full py-4 bg-brand text-white font-bold rounded-xl hover:bg-brand/90 disabled:opacity-60 transition-all duration-200 flex items-center justify-center gap-2.5 text-sm shadow-lg shadow-brand/30"
                  >
                    {status === "sending" ? (
                      <>
                        <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                          <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity="0.3"/>
                          <path d="M3 12A9 9 0 0112 3"/>
                        </svg>
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                          <line x1="22" y1="2" x2="11" y2="13"/>
                          <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                        </svg>
                        Send Message
                      </>
                    )}
                  </button>

                  <p className="text-navy/35 text-xs text-center">
                    By submitting, you agree to our{" "}
                    <a href="#" className="text-brand hover:underline">Privacy Policy</a>. We never share your data.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Right: Info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Quick contact */}
            <div className="bg-navy rounded-2xl p-6 text-white">
              <h3
                className="font-display font-bold text-lg mb-5"
                style={{ fontFamily: "var(--font-sora)" }}
              >
                Quick Contact
              </h3>
              <div className="space-y-5">
                {[
                  {
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2.5">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.04 1.13 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                      </svg>
                    ),
                    label: "Call Us", value: "+91 22 9988 7766", href: "tel:+912299887766",
                  },
                  {
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2.5">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                    ),
                    label: "Email Us", value: "support@avantiparcel.com", href: "mailto:support@avantiparcel.com",
                  },
                  {
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="#25D366" stroke="#25D366" strokeWidth="0">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                    ),
                    label: "WhatsApp", value: "+91 90228 87766", href: "https://wa.me/919022887766",
                  },
                ].map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    className="flex items-center gap-4 group"
                    target={c.href.startsWith("https") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white/10 group-hover:bg-brand/20 flex items-center justify-center transition-all shrink-0">
                      {c.icon}
                    </div>
                    <div>
                      <p className="text-white/40 text-xs">{c.label}</p>
                      <p className="text-white text-sm font-medium group-hover:text-brand transition-colors">
                        {c.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="text-white/40 text-xs mb-1">Support Hours</p>
                <p className="text-white text-sm font-medium">Monday – Saturday</p>
                <p className="text-brand text-sm">8:00 AM – 9:00 PM IST</p>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="bg-white rounded-2xl border border-navy/5 overflow-hidden shadow-md">
              <div className="relative h-48 bg-gradient-to-br from-navy/5 to-brand/5">
                {/* Placeholder map with SVG */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div className="text-center">
                    <p className="text-navy font-semibold text-sm">Mumbai Head Office</p>
                    <p className="text-navy/40 text-xs">Andheri East, Mumbai</p>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Andheri+East+Mumbai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 px-5 py-2 bg-brand text-white text-xs font-semibold rounded-lg hover:bg-brand/90 transition-all flex items-center gap-1.5"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                    Open in Google Maps
                  </a>
                </div>
                {/* Decorative map grid */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{ backgroundImage: "linear-gradient(#0b1d3a15 1px, transparent 1px), linear-gradient(90deg, #0b1d3a15 1px, transparent 1px)", backgroundSize: "30px 30px" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Offices */}
        <div className="mt-14">
          <h2
            className="font-display text-2xl font-bold text-navy mb-8 text-center"
            style={{ fontFamily: "var(--font-sora)" }}
          >
            Our <span className="text-gradient">Offices</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offices.map((office) => (
              <div
                key={office.city}
                className="group bg-white rounded-2xl border border-navy/5 p-6 hover:shadow-xl hover:shadow-navy/5 hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-brand/10 group-hover:bg-brand transition-all duration-300 flex items-center justify-center">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f97316" className="group-hover:stroke-white transition-colors duration-300" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <h3
                    className="font-bold text-navy"
                    style={{ fontFamily: "var(--font-sora)" }}
                  >
                    {office.city}
                  </h3>
                </div>
                <div className="space-y-3">
                  <p className="text-navy/55 text-sm leading-relaxed">{office.address}</p>
                  <div className="flex flex-col gap-1.5 pt-2 border-t border-navy/5">
                    <a href={`tel:${office.phone}`} className="text-navy/60 hover:text-brand text-sm flex items-center gap-2 transition-colors">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.04 1.13 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                      </svg>
                      {office.phone}
                    </a>
                    <a href={`mailto:${office.email}`} className="text-navy/60 hover:text-brand text-sm flex items-center gap-2 transition-colors">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                      {office.email}
                    </a>
                    <p className="text-navy/45 text-xs flex items-center gap-2 mt-1">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                      </svg>
                      {office.hours}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ teaser */}
        <div className="mt-14 bg-navy rounded-2xl p-8 text-center relative overflow-hidden">
          <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-brand/15 blur-[60px]" />
          <div className="relative">
            <p className="text-brand text-sm font-semibold mb-3">Still have questions?</p>
            <h3
              className="font-display text-2xl font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-sora)" }}
            >
              We&apos;re just one message away
            </h3>
            <p className="text-white/50 text-sm max-w-md mx-auto mb-6">
              Our support team is available 6 days a week. You can also reach us via WhatsApp for faster assistance.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://wa.me/919022887766"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#1ebe5d] transition-all text-sm flex items-center justify-center gap-2"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat on WhatsApp
              </a>
              <a
                href="tel:+912299887766"
                className="px-6 py-3 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all text-sm flex items-center justify-center gap-2"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.04 1.13 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
                Call Us Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
