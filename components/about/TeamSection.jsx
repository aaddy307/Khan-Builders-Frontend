import ScrollReveal from "@/components/ScrollReveal";

export default function TeamSection() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="px-6 md:px-16 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left Column: Message / Bio */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <ScrollReveal delay={100}>
              <div className="mb-4 w-[60px] h-px bg-gold" />
              <span className="block mb-4 font-sans text-[11px] font-bold text-gold tracking-[0.2em] uppercase">
                Meet The Founder
              </span>
              <h2 className="font-serif text-4xl md:text-[48px] font-bold text-charcoal-dark leading-[1.2] mb-8">
                The Visionary
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="space-y-6 font-sans text-[18px] text-charcoal leading-[1.8]">
                <p className="italic font-serif text-2xl text-charcoal-dark border-l-4 border-gold pl-6 py-2 mb-8">
                  "We don't just construct buildings; we build legacies of trust, precision, and architectural elegance that stand the test of time."
                </p>
                <p>
                  Waseem Khan established Khan Builders & Developers with a singular vision: to redefine luxury living through uncompromising quality and architectural brilliance. Under his leadership, the firm has delivered premier residential and commercial developments, earning a reputation for integrity and excellence in craftsmanship.
                </p>
                <p>
                  By bridging contemporary design with engineering excellence, he ensures that every project not only meets the highest standards of luxury but also enriches the community it belongs to.
                </p>
              </div>

              <div className="mt-10">
                <span className="font-serif text-3xl font-bold text-gold block">
                  Waseem Khan
                </span>
                <span className="text-xs uppercase tracking-wider text-gray-500 font-medium mt-1 block">
                  CEO & Founder, Khan Builders & Developers
                </span>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Profile Card */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <ScrollReveal delay={150} className="w-full max-w-sm">
              <div className="team-card-hover group flex flex-col cursor-pointer">
                {/* Photo */}
                <div className="overflow-hidden mb-6 aspect-4/5 bg-cream-dark">
                  <img
                    src="/AboutsUsMain.jpg"
                    alt="Waseem Khan"
                    className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                  />
                </div>

                {/* Info */}
                <div className="relative pb-4">
                  <span className="block mb-2 font-sans text-[11px] font-semibold text-gold tracking-[0.2em] uppercase">
                    CEO & Founder
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-charcoal-dark transition-colors duration-300 group-hover:text-gold">
                    Waseem Khan
                  </h3>
                  {/* Animated gold underline */}
                  <div className="absolute bottom-0 left-0 h-[2px] bg-gold w-0 transition-all duration-500 ease-out group-hover:w-full" />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

