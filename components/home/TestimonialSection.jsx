import ScrollReveal from "@/components/ScrollReveal";

export default function TestimonialSection() {
  return (
    <section className="py-24 bg-white">
      <div className="px-6 md:px-16 text-center max-w-[800px] mx-auto">
        <ScrollReveal delay={100}>
          {/* Gold Quotation Mark */}
          <div className="font-serif text-[96px] text-gold leading-[0.5] mb-8 opacity-70">
            &ldquo;
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <blockquote className="font-serif text-xl md:text-[28px] font-medium text-charcoal-dark leading-relaxed italic mb-8">
            Khan Builders transformed our dream of owning a luxury home into a
            beautiful reality. The attention to detail and quality of construction
            surpassed every expectation. Truly a developer you can trust.
          </blockquote>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="w-12 h-px bg-gold mx-auto mb-6" />
          <div>
            <p className="font-sans text-[14px] font-bold text-charcoal-dark uppercase tracking-[0.15em]">
              Rahul Sharma
            </p>
            <p className="font-sans text-[12px] text-muted mt-1">
              Homeowner, The Belvedere Estate
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
