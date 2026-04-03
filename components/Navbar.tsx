"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Track Shipment", href: "/track" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#why-us" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md shadow-navy/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-brand flex items-center justify-center shadow-md">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="9" y="14" width="6" height="8" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <span
              className={`font-display font-800 text-lg leading-none tracking-tight transition-colors ${
                scrolled ? "text-navy" : "text-white"
              }`}
              style={{ fontFamily: "var(--font-sora)", fontWeight: 800 }}
            >
              Avanti
            </span>
            <span
              className="text-brand font-display text-lg leading-none font-800"
              style={{ fontFamily: "var(--font-sora)", fontWeight: 800 }}
            >
              {" "}Parcel
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                pathname === link.href
                  ? "text-brand font-semibold"
                  : scrolled
                  ? "text-navy/70 hover:text-brand hover:bg-brand/5"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA button */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/track"
            className="px-5 py-2.5 bg-brand text-white text-sm font-semibold rounded-lg hover:bg-brand/90 transition-all duration-200 shadow-md shadow-brand/30 hover:shadow-brand/50"
          >
            Track Shipment
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`md:hidden p-2 rounded-lg transition-colors ${
            scrolled ? "text-navy hover:bg-navy/5" : "text-white hover:bg-white/10"
          }`}
          aria-label="Toggle menu"
        >
          <div className="w-5 h-4 flex flex-col justify-between">
            <span
              className={`block h-0.5 rounded transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-1.5" : ""
              } ${scrolled ? "bg-navy" : "bg-white"}`}
            />
            <span
              className={`block h-0.5 rounded transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              } ${scrolled ? "bg-navy" : "bg-white"}`}
            />
            <span
              className={`block h-0.5 rounded transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-2.5" : ""
              } ${scrolled ? "bg-navy" : "bg-white"}`}
            />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white border-t border-navy/5 px-4 py-4 flex flex-col gap-1 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                pathname === link.href
                  ? "text-brand bg-brand/5 font-semibold"
                  : "text-navy/70 hover:text-brand hover:bg-brand/5"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/track"
            onClick={() => setMenuOpen(false)}
            className="mt-2 px-4 py-3 bg-brand text-white text-sm font-semibold rounded-lg text-center"
          >
            Track Shipment
          </Link>
        </div>
      </div>
    </header>
  );
}
