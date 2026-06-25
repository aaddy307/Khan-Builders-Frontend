import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import PropertiesSection from "@/components/home/PropertiesSection";
import WhyUsSection from "@/components/home/WhyUsSection";
import TestimonialSection from "@/components/home/TestimonialSection";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "Khan Builders & Developers | Premium Real Estate",
  description:
    "Premium residential and commercial developments across India. Luxury villas, apartments, and commercial spaces built with architectural excellence.",
  openGraph: {
    title: "Khan Builders & Developers | Premium Real Estate",
    description:
      "Premium residential and commercial developments across India.",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <PropertiesSection />
      <WhyUsSection />
      <TestimonialSection />

      {/* Footer CTA Banner */}
      <section className="py-24 text-center bg-charcoal border-y border-white/5">
        <div className="px-6 max-w-[768px] mx-auto">
          <ScrollReveal delay={100}>
            <h2 className="mb-6 font-serif text-3xl md:text-[48px] font-bold text-white leading-tight">
              Ready to Find Your Dream Home?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="mb-10 font-sans text-[17px] text-[#A6A6A6] leading-relaxed">
              Connect with our luxury real estate experts to explore our portfolio
              and discover a space that truly resonates with you.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={300}>
            <Link
              href="/contact"
              className="uppercase inline-block bg-gold text-charcoal-dark px-10 py-4 font-sans font-bold text-[12px] tracking-[0.2em] rounded-[2px] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(197,160,89,0.35)]"
            >
              Contact Us Today
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
