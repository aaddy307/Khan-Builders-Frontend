import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-charcoal-dark text-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/HeroBanner.jpg')",
            backgroundAttachment: "fixed",
          }}
        />
        {/* Semi-transparent dark overlay to ensure readability */}
        <div className="absolute inset-0 bg-charcoal-dark/84" />
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 grid-bg opacity-30" />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 px-6 md:px-16 pt-24 pb-32 max-w-[1440px] mx-auto">
        {/* Left Content */}
        <div className="w-full md:w-1/2 z-10 flex flex-col justify-center">
          {/* Overline */}
          <ScrollReveal delay={100}>
            <p className="mb-6 uppercase text-gold font-sans text-[11px] font-semibold tracking-[0.2em] border-l-2 border-gold pl-3">
              Premium Real Estate Developers
            </p>
          </ScrollReveal>

          {/* Headline */}
          <ScrollReveal delay={200}>
            <h1 className="mb-6 font-serif text-5xl md:text-[68px] font-bold leading-[1.1] tracking-tight">
              Building Dreams,
              <br />
              <span className="text-gold italic font-medium">One Home at a Time.</span>
            </h1>
          </ScrollReveal>

          {/* Body */}
          <ScrollReveal delay={300}>
            <p className="mb-10 font-sans text-[17px] text-[#A6A6A6] leading-relaxed max-w-[480px]">
              Premium residential and commercial developments across India. Elevating
              landscapes and redefining modern living through meticulous architecture.
            </p>
          </ScrollReveal>

          {/* CTAs */}
          <ScrollReveal delay={400}>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/properties"
                className="flex items-center gap-2 bg-gold text-charcoal-dark px-7 py-4 font-sans font-bold text-[12px] tracking-wider uppercase transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(197,160,89,0.35)] rounded-[2px] group"
              >
                Explore Properties
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/about"
                className="border border-white/20 text-white px-7 py-4 font-sans font-bold text-[12px] tracking-wider uppercase transition-all duration-300 hover:bg-white/10 hover:border-white/40 rounded-[2px]"
              >
                Our Story
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Image Block */}
        <div className="w-full md:w-1/2 flex justify-end">
          <ScrollReveal delay={300} className="w-full max-w-[440px]">
            <div className="relative w-full aspect-3/4 border-4 border-gold rounded-[2px] overflow-hidden shadow-2xl group">
              {/* Premium Image */}
              <img
                src="/HeroBannerMain.jpg"
                alt="Khan Builders Signature Real Estate Project"
                className="w-full h-full object-cover transition-transform duration-1000 ease-in-out group-hover:scale-105"
              />

              {/* Featured Badge */}
              <div className="absolute bottom-6 left-6 p-4 bg-charcoal-dark/80 backdrop-blur-xs border-l-4 border-gold">
                <p className="mb-1 font-sans text-[10px] font-bold text-gold uppercase tracking-[0.2em] leading-none">
                  Featured Property
                </p>
                <p className="font-serif text-lg text-white">
                  Signature Project
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Marquee Strip */}
      <div className="bg-gold py-3.5 overflow-hidden">
        <div className="marquee-track">
          {[...Array(6)].map((_, i) => (
            <span
              key={i}
              className="font-sans text-[10px] font-bold text-white tracking-[0.2em] uppercase whiteSpace-nowrap mr-12"
            >
              RESIDENTIAL &bull; COMMERCIAL &bull; LUXURY VILLAS &bull; PLOTTED DEVELOPMENTS &bull; PREMIUM TOWNSHIPS &bull;&nbsp;
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
