"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "ABOUT US", href: "/about" },
  { label: "PROPERTIES", href: "/properties" },
  { label: "CONTACT US", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Fixed Navbar */}
      <header className={`fixed top-0 left-0 w-full z-50 flex items-center h-[68px] transition-all duration-300 ${
        scrolled
          ? "bg-black/85 backdrop-blur-md border-b border-gold-muted shadow-lg"
          : "bg-transparent border-b border-transparent"
      }`}>
        <div className="flex justify-between items-center w-full h-full px-6 md:px-16 max-w-[1440px] mx-auto">
          {/* Logo with Emblem */}
          <Link href="/" className="flex items-center gap-3 group" onClick={() => setMobileOpen(false)}>
            {/* Emblem SVG */}
            <div className="relative flex items-center justify-center w-9 h-9 border border-gold/45 rounded-[2px] bg-charcoal-light/40 transition-all duration-500 group-hover:border-gold group-hover:shadow-[0_0_15px_rgba(197,160,89,0.25)]">
              {/* Gold SVG Geometric Monogram K */}
              <svg width="20" height="20" viewBox="0 0 100 100" fill="none" className="transition-transform duration-500 group-hover:scale-105">
                {/* Decorative Brackets */}
                <path d="M 12 12 L 24 12 M 12 12 L 12 24" stroke="#C5A059" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M 88 88 L 76 88 M 88 88 L 88 76" stroke="#C5A059" strokeWidth="5.5" strokeLinecap="round" />
                {/* Monogram K */}
                <path d="M 36 26 L 36 74" stroke="#C5A059" strokeWidth="7" strokeLinecap="round" />
                <path d="M 64 26 L 37 50" stroke="#C5A059" strokeWidth="7" strokeLinecap="round" />
                <path d="M 43 45 L 64 74" stroke="#C5A059" strokeWidth="7" strokeLinecap="round" />
              </svg>
              {/* Hover glowing background */}
              <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2px]" />
            </div>

            {/* Logo Text */}
            <div className="flex flex-col">
              <span className="font-serif font-bold text-[16px] leading-tight tracking-[0.06em] text-white transition-colors duration-300 group-hover:text-gold">
                KHAN <span className="text-gold group-hover:text-white transition-colors duration-300">BUILDERS</span>
              </span>
              <span className="font-sans text-[8.5px] uppercase tracking-[0.24em] leading-none text-[#A6A6A6] mt-0.5">
                &amp; DEVELOPERS
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`group font-sans text-[11px] uppercase tracking-[0.2em] font-semibold transition-all duration-300 relative py-1.5 ${
                  isActive(link.href)
                    ? "text-gold"
                    : "text-[#E6E6E6] hover:text-gold"
                }`}
              >
                {link.label}
                {/* Micro-interactive Underline Indicator */}
                <span className={`absolute bottom-0 left-0 h-[1.5px] bg-gold transition-all duration-300 ${
                  isActive(link.href) ? "w-full" : "w-0 group-hover:w-full"
                }`} />
              </Link>
            ))}
          </nav>

          {/* CTA Button + Mobile Hamburger */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden md:block relative overflow-hidden border border-gold text-white hover:text-charcoal-dark px-5 py-2.5 font-sans font-bold text-[11px] tracking-[0.15em] uppercase rounded-[2px] transition-all duration-300 group hover:shadow-[0_0_20px_rgba(197,160,89,0.35)]"
            >
              {/* Hover background fill slide */}
              <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
              {/* Button text */}
              <span className="relative z-10">Enquire Now</span>
            </Link>

            <button
              className="md:hidden text-gold hover:text-gold-dark transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
        <button
          className="absolute top-6 right-6 text-gold hover:text-gold-dark transition-colors"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        >
          <X size={28} />
        </button>

        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className={`font-serif text-xl uppercase tracking-[0.15em] transition-colors duration-300 ${
              isActive(link.href) ? "text-gold font-semibold" : "text-white hover:text-gold"
            }`}
          >
            {link.label}
          </Link>
        ))}

        <Link
          href="/contact"
          onClick={() => setMobileOpen(false)}
          className="mt-4 border border-gold text-white hover:text-charcoal-dark px-8 py-3 font-sans font-bold text-[12px] tracking-widest uppercase rounded-[2px] relative overflow-hidden group transition-all duration-300"
        >
          <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
          <span className="relative z-10">Enquire Now</span>
        </Link>
      </div>
    </>
  );
}
