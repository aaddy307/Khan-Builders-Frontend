import ScrollReveal from "@/components/ScrollReveal";

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden flex flex-col justify-center bg-charcoal-dark h-[45vh] min-h-[360px]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/aboutUs.jpg')",
            backgroundAttachment: "fixed",
          }}
        />
        {/* Semi-transparent dark overlay to ensure readability */}
        <div className="absolute inset-0 bg-charcoal-dark/84" />
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 grid-bg opacity-30" />
      </div>

      {/* Geometric SVG Overlay */}
      <div className="absolute bottom-0 right-0 pointer-events-none p-16 opacity-15 z-10">
        <svg width="220" height="220" viewBox="0 0 100 100" fill="none">
          <polygon
            points="50,0 100,50 50,100 0,50"
            stroke="#C5A059"
            strokeWidth="1"
            fill="rgba(197,160,89,0.1)"
          />
          <polygon
            points="50,10 90,50 50,90 10,50"
            stroke="#C5A059"
            strokeWidth="0.5"
            fill="none"
          />
        </svg>
      </div>

      <div className="relative z-10 px-6 md:px-16 w-full max-w-[1440px] mx-auto">
        {/* Breadcrumb */}
        <ScrollReveal delay={100}>
          <p className="mb-6 uppercase font-sans text-[11px] font-semibold tracking-[0.2em] text-gold/60">
            <span className="text-white">Home</span> / About Us
          </p>
        </ScrollReveal>

        {/* Headline */}
        <ScrollReveal delay={200}>
          <h1 className="font-serif text-5xl md:text-[64px] font-bold text-white leading-[1.1] tracking-tight mb-6">
            Built on Trust.
            <br />
            <span className="text-gold italic font-medium">Driven by Vision.</span>
          </h1>
        </ScrollReveal>

        {/* Gold Rule */}
        <ScrollReveal delay={300}>
          <div className="w-20 h-px bg-gold" />
        </ScrollReveal>
      </div>
    </section>
  );
}
