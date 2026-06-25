import ScrollReveal from "@/components/ScrollReveal";

const milestones = [
  {
    year: "2010",
    title: "Foundation",
    desc: "Established with a vision to redefine urban luxury.",
    side: "left",
  },
  {
    year: "2015",
    title: "Expansion",
    desc: "Launch of our flagship commercial development portfolio.",
    side: "right",
  },
  {
    year: "2023",
    title: "Legacy",
    desc: 'Awarded "Developer of the Year" for architectural excellence.',
    side: "left",
  },
];

export default function Timeline() {
  return (
    <section className="py-24 md:py-32 overflow-hidden bg-white">
      <div className="relative px-6 md:px-16 max-w-[1440px] mx-auto">
        {/* Section heading */}
        <ScrollReveal delay={100}>
          <h2 className="text-center mb-20 font-serif text-4xl md:text-[48px] font-bold text-charcoal-dark">
            Our Journey
          </h2>
        </ScrollReveal>

        {/* Vertical line */}
        <div className="absolute left-1/2 top-[140px] bottom-16 w-px bg-gold hidden md:block -translate-x-1/2" />

        <div className="space-y-20 md:space-y-24 relative">
          {milestones.map((m, i) => (
            <div key={i} className="flex flex-col md:flex-row items-center w-full relative">
              {m.side === "left" ? (
                <>
                  {/* Left content */}
                  <div className="w-full md:w-1/2 pr-0 md:pr-16 text-left md:text-right">
                    <ScrollReveal delay={i * 100}>
                      <div className="font-serif text-[28px] font-bold text-gold">
                        {m.year}
                      </div>
                      <h4 className="mt-2 font-sans font-bold text-charcoal-dark tracking-widest text-[15px] uppercase">
                        {m.title}
                      </h4>
                      <p className="mt-2 font-sans text-[14px] text-muted leading-relaxed">
                        {m.desc}
                      </p>
                    </ScrollReveal>
                  </div>
                  {/* Diamond node */}
                  <div className="absolute left-1/2 w-4 h-4 bg-gold rotate-45 border-2 border-white shadow-[0_0_0_2px_#C5A059] hidden md:block -translate-x-1/2" />
                  {/* Right spacer */}
                  <div className="hidden md:block md:w-1/2 pl-16" />
                </>
              ) : (
                <>
                  {/* Left spacer */}
                  <div className="hidden md:block md:w-1/2 pr-16" />
                  {/* Diamond node */}
                  <div className="absolute left-1/2 w-4 h-4 bg-gold rotate-45 border-2 border-white shadow-[0_0_0_2px_#C5A059] hidden md:block -translate-x-1/2" />
                  {/* Right content */}
                  <div className="w-full md:w-1/2 pl-0 md:pl-16 text-left">
                    <ScrollReveal delay={i * 100}>
                      <div className="font-serif text-[28px] font-bold text-gold">
                        {m.year}
                      </div>
                      <h4 className="mt-2 font-sans font-bold text-charcoal-dark tracking-widest text-[15px] uppercase">
                        {m.title}
                      </h4>
                      <p className="mt-2 font-sans text-[14px] text-muted leading-relaxed">
                        {m.desc}
                      </p>
                    </ScrollReveal>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
